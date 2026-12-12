import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import {
  analyzeCaseAndCareer,
  buildLiveSessionConfig,
  generateDailyBriefing,
  getApiKey,
  getLiveAi,
  resolvePersona,
  sanitizeContext,
} from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function createAppServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(getApiKey()),
      liveModel: 'gemini-4-live',
      standardModel: 'gemini-4-hydrogen',
    });
  });

  app.post('/api/ai/coach', async (req, res) => {
    if (!getApiKey()) {
      return res.status(503).json({
        error: 'Layanan AI belum aktif karena GEMINI_API_KEY belum terpasang di server.',
      });
    }
    try {
      const ctx = sanitizeContext(req.body?.context ?? req.body);
      const analysis = await analyzeCaseAndCareer(ctx);
      return res.json({ ok: true, analysis });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghubungi layanan AI.';
      console.error('[AI Coach Error]', err);
      return res.status(500).json({ error: msg });
    }
  });

  app.post('/api/ai/briefing', async (req, res) => {
    if (!getApiKey()) {
      return res.status(503).json({
        error: 'Layanan AI belum aktif karena GEMINI_API_KEY belum terpasang di server.',
      });
    }
    try {
      const ctx = sanitizeContext(req.body?.context ?? req.body);
      const briefing = await generateDailyBriefing(ctx);
      return res.json({ ok: true, briefing });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat buletin harian.';
      console.error('[AI Briefing Error]', err);
      return res.status(500).json({ error: msg });
    }
  });

  if (IS_PROD) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws/live' });

  wss.on('connection', (clientWs) => {
    let liveSession: Awaited<ReturnType<ReturnType<typeof getLiveAi>['live']['connect']>> | null = null;
    let isClosing = false;

    const sendClient = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const cleanupSession = () => {
      if (isClosing) return;
      isClosing = true;
      if (liveSession) {
        try {
          liveSession.close();
        } catch {
          // Ignore close failure
        }
        liveSession = null;
      }
    };

    clientWs.on('close', cleanupSession);
    clientWs.on('error', cleanupSession);

    clientWs.on('message', async (raw) => {
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        sendClient({ type: 'error', message: 'Format pesan WebSocket tidak valid.' });
        return;
      }

      const type = String(msg.type || '');

      if (type === 'start') {
        if (liveSession) {
          cleanupSession();
          isClosing = false;
        }
        if (!getApiKey()) {
          sendClient({
            type: 'error',
            message: 'GEMINI_API_KEY belum terpasang di server untuk percakapan suara Live.',
          });
          return;
        }

        try {
          const liveAi = getLiveAi();
          const persona = resolvePersona(msg.persona);
          const ctx = sanitizeContext(msg.context);
          const sessionParams = buildLiveSessionConfig(persona, ctx);

          liveSession = await liveAi.live.connect({
            model: sessionParams.model,
            config: sessionParams.config,
            callbacks: {
              onopen: () => {
                sendClient({
                  type: 'ready',
                  persona: persona.id,
                  label: persona.label,
                });
              },
              onmessage: (serverMsg) => {
                const sc = serverMsg?.serverContent;
                if (!sc) return;

                if (sc.interrupted) {
                  sendClient({ type: 'interrupted' });
                }

                if (sc.inputTranscription?.text) {
                  sendClient({
                    type: 'input_transcript',
                    text: sc.inputTranscription.text,
                  });
                }

                if (sc.outputTranscription?.text) {
                  sendClient({
                    type: 'output_transcript',
                    text: sc.outputTranscription.text,
                  });
                }

                const parts = sc.modelTurn?.parts || [];
                for (const part of parts) {
                  const inline = part?.inlineData;
                  if (inline?.data && String(inline.mimeType || '').startsWith('audio/pcm')) {
                    sendClient({
                      type: 'audio',
                      data: inline.data,
                      mimeType: inline.mimeType,
                    });
                  }
                }

                if (sc.turnComplete) {
                  sendClient({ type: 'turn_complete' });
                }
              },
              onerror: (err) => {
                const message = err instanceof Error ? err.message : 'Koneksi Gemini Live terganggu.';
                sendClient({ type: 'error', message });
              },
              onclose: () => {
                if (!isClosing) {
                  sendClient({ type: 'closed' });
                }
              },
            },
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Gagal membuka sesi suara Gemini Live.';
          console.error('[Live WS Connect Error]', err);
          sendClient({ type: 'error', message });
        }
        return;
      }

      if (!liveSession) return;

      if (type === 'audio' && typeof msg.data === 'string' && msg.data.length > 0) {
        try {
          liveSession.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Gagal mengirim audio.';
          sendClient({ type: 'error', message });
        }
        return;
      }

      if (type === 'text' && typeof msg.text === 'string' && msg.text.trim()) {
        try {
          liveSession.sendClientContent({
            turns: [{ role: 'user', parts: [{ text: msg.text.trim().slice(0, 600) }] }],
            turnComplete: true,
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Gagal mengirim pertanyaan teks.';
          sendClient({ type: 'error', message });
        }
        return;
      }

      if (type === 'context' && msg.context) {
        try {
          const ctx = sanitizeContext(msg.context);
          const note = [
            `Pembaruan konteks permainan: ${ctx.name}, Lv.${ctx.level}, Fase ${ctx.phase}.`,
            ctx.activeCase ? `Kasus aktif saat ini: ${ctx.activeCase}` : '',
          ]
            .filter(Boolean)
            .join(' ');
          liveSession.sendClientContent({
            turns: [{ role: 'user', parts: [{ text: note }] }],
            turnComplete: false,
          });
        } catch {
          // Ignore non-fatal mid-session context update failure
        }
        return;
      }

      if (type === 'stop') {
        cleanupSession();
        isClosing = false;
        sendClient({ type: 'closed' });
      }
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Phantasy server listening on http://0.0.0.0:${PORT}`);
  });
}

createAppServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
