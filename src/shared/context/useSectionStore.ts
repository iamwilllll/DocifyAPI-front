import { create } from 'zustand';
import type { SectionT } from '@/features/section/types';

interface SectionState {
    sections: SectionT[];
    setSections: (sections: SectionT[]) => void;
}

export const useSectionStore = create<SectionState>((set) => ({
    sections: [],
    setSections: (sections) => set(() => ({ sections })),
}));
