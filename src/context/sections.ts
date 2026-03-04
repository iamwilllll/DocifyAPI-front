import { create } from 'zustand';
import type { ApiEndpointItemProps } from '../types';

export interface Section {
    _id: string;
    sectionName: string;
    sectionDescription: string;
    endpoints: ApiEndpointItemProps[];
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
