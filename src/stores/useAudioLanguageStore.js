import { create } from 'zustand';
import { AUDIO_LANGUGAES } from "@/src/lib/constants/audioLanguages";

export const useAudioLanguageStore = create((set) => ({
    audioLanguage: AUDIO_LANGUGAES.ENGLISH,
    setAudioLanguage: (lang) => set({ audioLanguage: lang }),
}));