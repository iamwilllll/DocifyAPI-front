import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export type JsonObject = { [key: string]: JsonValue };

export type EndpointT = {
    _id: string;
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    URL: string;
    jsonSchema?: JsonObject | string;
    description?: ReactNode;
};

export type CreateEndpointOptions = EndpointT & {
    sectionId: string;
};

export type DeleteEndpointOptions = {
    endpointId: string;
    sectionId: string;
};

export type UpdatedEndpointOptions = {
    endpointId: string;
    sectionId: string;
    updatedEndpointData: EndpointT;
};
