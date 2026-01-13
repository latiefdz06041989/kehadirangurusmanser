
import { GoogleGenAI } from "@google/genai";
import { AttendanceEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeAttendance = async (entries: AttendanceEntry[]) => {
  if (entries.length === 0) return "Belum ada data untuk dianalisis.";

  const dataSummary = entries.map(e => ({
    tanggal: e.tanggal,
    kelas: e.kelas,
    guru: e.namaGuru,
    mapel: e.mataPelajaran,
    statusGuru: e.alasanTidakHadir === '-' ? 'Hadir' : 'Tidak Hadir',
    rekapSiswa: e.rekapSiswa,
    tugas: e.memberiTugas ? 'Ya' : 'Tidak'
  }));

  const prompt = `Analisis data kehadiran guru dan rekapitulasi siswa berikut: ${JSON.stringify(dataSummary)}. 
  Berikan ringkasan dalam 3 poin mengenai:
  1. Tren kehadiran guru per kelas.
  2. Kondisi kehadiran siswa berdasarkan teks rekapitulasi yang diisi (analisis tingkat kehadiran jika disebutkan).
  3. Saran untuk peningkatan disiplin sekolah di SMAN 1 Serangpanjang.
  Balas dalam Bahasa Indonesia yang profesional dan lugas.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Gagal memuat analisis AI saat ini.";
  }
};
