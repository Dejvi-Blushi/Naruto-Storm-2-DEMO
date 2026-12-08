import { create } from 'zustand';

export const useDisableControls = create((set) => ({
    disableControls: false,
    setDisableControls: (bool) => set({ disableControls: bool }),
}));