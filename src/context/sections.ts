import { create } from 'zustand';
import type { EndpointOptions } from '../types';

export interface Section {
    _id: string;
    sectionName: string;
    sectionDescription: string;
    endpoints: EndpointOptions[];
}

interface SectionState {
    sections: Section[];
    setSections: (sections: Section[]) => void;
}

export const useSectionStore = create<SectionState>((set) => ({
    sections: [],

    setSections: (sections) =>
        set(() => ({
            sections,
        })),
}));
