export * from './context';

import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export type JsonObject = { [key: string]: JsonValue };

export type CreatedSectionOptions = {
    sectionName: string;
    sectionDescription: string;
};

export type UpdatedSectionOptions = {
    sectionId: string;
    updatedSectionData: CreatedSectionOptions;
};

export type DeleteSectionOptions = {
    sectionId: string;
};

export type EndpointOptions = {
    _id: string;
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    URL: string;
    jsonSchema?: JsonObject | string;
    description?: ReactNode;
};

export type CreateEndpointOptions = EndpointOptions & {
    sectionId: string;
};

export type UpdatedEndpointOptions = {
    endpointId: string;
    sectionId: string;
    updatedEndpointData: EndpointOptions;
};

export type DeleteEndpointOptions = {
    endpointId: string;
    sectionId: string;
};

export type ActiveFormType = {
    component: React.ElementType;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    props?: any;
} | null;

export type SectionT = {
    _id: string;
    sectionName: string;
    sectionDescription: string;
    endpoints: EndpointOptions[];
};
