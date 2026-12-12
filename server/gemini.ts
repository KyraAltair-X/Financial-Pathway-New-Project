import { GoogleGenAI, Modality, ThinkingLevel, Type } from '@google/genai';

const USER_AGENT_HEADER = { 'User-Agent': 'aistudio-build' };

let cachedStandardKey = '';
let cachedStandardClient: GoogleGenAI | null = null;

let cachedLiveKey = '';
let cachedLiveClient: GoogleGenAI | null = null;

export function getApiKey(): string {
  return String(process.env.GEMINI_API_KEY || '').trim();
}

export function getStandardAi(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi pada server.');
  }
  if (!cachedStandardClient || cachedStandardKey !== apiKey) {
    cachedStandardKey = apiKey;
    cachedStandardClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: USER_AGENT_HEADER },
    });
  }
  return cachedStandardClient;
}

export function getLiveAi(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi pada server.');
  }
  if (!cachedLiveClient || cachedLiveKey !== apiKey) {
    cachedLiveKey = apiKey;
    cachedLiveClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: USER_AGENT_HEADER },
    });
  }
  return cachedLiveClient;
}

export interface PlayerContextInput {
  name?: string;
  level?: number;
  track?: string;
  rank?: string;
  money?: number;
  rep?: number;
  phase?: string;
  certs?: string[];
  activeQuest?: string;
  activeCase?: string;
  options?: string[];
  questionPrompt?: string;
}

export function sanitizeContext(raw: unknown): PlayerContextInput {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const str = (v: unknown, max = 320) =>
    typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';
  const num = (v: unknown, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };
  const certs = Array.isArray(obj.certs)
    ? obj.certs.map((c) => str(c, 48)).filter(Boolean).slice(0, 16)
    : [];
  const options = Array.isArray(obj.options)
    ? obj.options.map((o) => str(o, 220)).filter(Boolean).slice(0, 6)
    : [];

  return {
    name: str(obj.name, 64) || 'Praktisi',
    level: Math.max(1, Math.min(999, Math.round(num(obj.level, 1)))),
    track: str(obj.track, 64) || 'Karier Keuangan',
    rank: str(obj.rank, 80) || 'Staf',
    money: Math.round(num(obj.money, 0)),
    rep: Math.round(num(obj.rep, 0)),
    phase: str(obj.phase, 32) || 'pagi',
    certs,
    activeQuest: str(obj.activeQuest, 240),
    activeCase: str(obj.activeCase, 900),
    options,
    questionPrompt: str(obj.questionPrompt, 420),
  };
}

export async function analyzeCaseAndCareer(ctx: PlayerContextInput) {
  const ai = getStandardAi();

  const contextLines = [
    `Nama Pemain: ${ctx.name}`,
    `Level: ${ctx.level} | Jalur: ${ctx.track} | Jabatan/Entitas: ${ctx.rank}`,
    `Saldo: Rp ${Number(ctx.money || 0).toLocaleString('id-ID')} | Reputasi: ${ctx.rep}`,
    `Fase Hari: ${ctx.phase}`,
    ctx.certs?.length ? `Sertifikasi & Izin: ${ctx.certs.join(', ')}` : 'Sertifikasi & Izin: Belum ada',
    ctx.activeQuest ? `Quest Aktif: ${ctx.activeQuest}` : '',
    ctx.activeCase ? `Kasus / Pertanyaan Aktif:\n${ctx.activeCase}` : '',
    ctx.options?.length ? `Opsi Jawaban di Layar:\n${ctx.options.map((o, i) => `${i + 1}. ${o}`).join('\n')}` : '',
    ctx.questionPrompt ? `Permintaan Khusus Pemain: ${ctx.questionPrompt}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const prompt = [
    'Kamu adalah Penasihat Strategis Senior bidang perpajakan, akuntansi (PSAK/SAK), kepabeanan, dan karier profesi keuangan Indonesia di dalam game RPG karier "Phantasy: The Financial Pathways".',
    'Berikan analisis tajam, ringkas, edukatif, dan taktis dalam Bahasa Indonesia berdasarkan konteks pemain di bawah ini.',
    'Jika ada kasus atau soal aktif di layar, bantu pemain memahami logika hukum/akuntansi dan jebakan yang sering muncul tanpa merusak sensasi belajar (jelaskan prinsip dasarnya dan alasan kuatnya).',
    'Jika tidak ada kasus aktif, berikan strategi konkret untuk naik jabatan, menjaga arus kas, memilih sertifikasi (Brevet, CPA, Kuasa Hukum, ADIT), atau menghadapi rival.',
    '',
    contextLines,
  ].join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          ringkasan: {
            type: Type.STRING,
            description: 'Ringkasan analisis taktis 2-3 kalimat yang langsung menukik ke inti situasi.',
          },
          dasarAturan: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '2-4 poin prinsip perpajakan, akuntansi, kepabeanan, atau tata kelola yang relevan.',
          },
          langkahTaktis: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '3 langkah aksi konkret berikutnya untuk kasus aktif atau progres karier.',
          },
          peluangKarier: {
            type: Type.STRING,
            description: 'Rekomendasi satu kalimat untuk sertifikasi, manajemen kas, atau langkah strategis jangka menengah.',
          },
        },
        required: ['ringkasan', 'dasarAturan', 'langkahTaktis', 'peluangKarier'],
      },
    },
  });

  const text = response.text || '';
  return JSON.parse(text);
}

export async function generateDailyBriefing(ctx: PlayerContextInput) {
  const ai = getStandardAi();

  const prompt = [
    'Buat buletin pasar & regulasi fiktif-realistis untuk dunia game RPG karier keuangan Indonesia "Phantasy: The Financial Pathways".',
    `Profil pemain: ${ctx.name} (Lv.${ctx.level}, ${ctx.rank}, Saldo Rp ${Number(ctx.money || 0).toLocaleString('id-ID')}, Reputasi ${ctx.rep}).`,
    'Hasilkan 3 berita singkat yang relevan dengan ekonomi Indonesia (pajak, audit korporasi, bea cukai, pasar modal/SBN) dan 1 tips taktis harian dalam Bahasa Indonesia.',
  ].join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          edisi: { type: Type.STRING },
          berita: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sektor: { type: Type.STRING },
                judul: { type: Type.STRING },
                dampak: { type: Type.STRING },
              },
              required: ['sektor', 'judul', 'dampak'],
            },
          },
          tipsHarian: { type: Type.STRING },
        },
        required: ['edisi', 'berita', 'tipsHarian'],
      },
    },
  });

  const text = response.text || '';
  return JSON.parse(text);
}

export type LivePersonaId = 'aruna' | 'arky' | 'hakim';

export interface LivePersonaSpec {
  id: LivePersonaId;
  label: string;
  voiceName: string;
  systemInstruction: string;
}

export const LIVE_PERSONAS: Record<LivePersonaId, LivePersonaSpec> = {
  aruna: {
    id: 'aruna',
    label: 'Aruna · Senior Partner',
    voiceName: 'Kore',
    systemInstruction:
      'Kamu adalah Aruna, Senior Tax & Financial Partner yang cerdas, hangat, elegan, dan tegas di distrik finansial "Phantasy: The Financial Pathways". Bicaralah dalam Bahasa Indonesia yang alami, padat, dan suportif layaknya mentor suara langsung di ruang kerja eksekutif. Jawab ringkas 2-4 kalimat per giliran agar percakapan suara terasa cepat dan hidup. Bantu pemain memahami strategi pajak, akuntansi, kepabeanan, investasi, dan dilema karier.',
  },
  arky: {
    id: 'arky',
    label: 'Arky · Tactical Strategist',
    voiceName: 'Fenrir',
    systemInstruction:
      'Kamu adalah Arky, analis strategi finansial dan negosiasi berkarisma di distrik finansial "Phantasy: The Financial Pathways". Bicaralah dalam Bahasa Indonesia dengan gaya tajam, lugas, dan berorientasi eksekusi. Berikan saran taktis singkat (2-4 kalimat) seputar duel negosiasi, proyek firma, arus kas, serta langkah mengungguli rival.',
  },
  hakim: {
    id: 'hakim',
    label: 'Majelis · Penguji Sidang',
    voiceName: 'Charon',
    systemInstruction:
      'Kamu adalah Ketua Majelis Hakim Pengadilan Pajak & Penguji Sertifikasi Profesi di "Phantasy: The Financial Pathways". Bicaralah dalam Bahasa Indonesia yang berwibawa, objektif, dan terstruktur. Ajukan klarifikasi singkat atau beri umpan balik atas argumen hukum pajak, bukti audit, dan kepabeanan dalam 2-4 kalimat.',
  },
};

export function resolvePersona(id: unknown): LivePersonaSpec {
  const key = String(id || 'aruna').toLowerCase() as LivePersonaId;
  return LIVE_PERSONAS[key] || LIVE_PERSONAS.aruna;
}

export function buildLiveSessionConfig(persona: LivePersonaSpec, ctx: PlayerContextInput) {
  const summary = [
    `Konteks pemain saat ini: ${ctx.name} (Level ${ctx.level}, ${ctx.rank}, Saldo Rp ${Number(ctx.money || 0).toLocaleString('id-ID')}, Reputasi ${ctx.rep}, Fase ${ctx.phase}).`,
    ctx.certs?.length ? `Izin/sertifikasi: ${ctx.certs.join(', ')}.` : '',
    ctx.activeQuest ? `Quest aktif: ${ctx.activeQuest}.` : '',
    ctx.activeCase ? `Sedang menghadapi kasus/soal: ${ctx.activeCase}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    model: 'gemini-4-live',
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: persona.voiceName,
          },
        },
      },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      systemInstruction: {
        parts: [{ text: `${persona.systemInstruction}\n\n${summary}` }],
      },
    },
  };
}
