import { GoogleGenAI } from "@google/genai";
import { THERAPIST_SYSTEM_INSTRUCTION, JOURNAL_ANALYSIS_INSTRUCTION } from '../constants';
import { JournalEntry } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Therapist Chat Service ---
// Chat masih tetap menggunakan API karena harus interaktif
export const createTherapistChat = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: THERAPIST_SYSTEM_INSTRUCTION,
      temperature: 0.7, 
    },
  });
};

// --- Journal Analysis Service ---
export const analyzeJournalEntries = async (entries: JournalEntry[]): Promise<string> => {
  // Hanya analisis 10 entri terakhir untuk konteks relevan
  const recentEntries = entries.slice(-10);
  
  if (recentEntries.length === 0) return "Belum ada data jurnal untuk dianalisis.";

  const dataString = recentEntries.map(e => 
    `Tanggal: ${e.date}, Mood: ${e.mood}, Hasil: ${e.tradeResult}, Catatan: "${e.notes}"`
  ).join('\n');

  const prompt = `Berikut adalah data jurnal trading user. Tolong analisis sesuai instruksi sistem.\n\n${dataString}`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            systemInstruction: JOURNAL_ANALYSIS_INSTRUCTION,
            temperature: 0.5, // Lebih analitis
        }
    });
    return response.text || "Gagal menganalisis pola.";
  } catch (error) {
    console.error("Analysis failed", error);
    return "Maaf, Dr. Candle sedang istirahat (Error Koneksi). Coba lagi nanti.";
  }
};
