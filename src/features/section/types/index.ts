import type { EndpointT } from '@/features/endpoint/types';

export type SectionT = {
    _id: string;
    sectionName: string;
    sectionDescription: string;
    endpoints: EndpointT[];
};

export type SectionOptionsT = {
    sectionName: string;
    sectionDescription: string;
};

export type UpdatedSectionOptions = {
    sectionId: string;
    updatedSectionData: SectionOptionsT;
};

export type DeleteSectionOptions = {
    sectionId: string;
};
