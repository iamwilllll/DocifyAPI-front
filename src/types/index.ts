import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };

export type ApiEndpointItemProps = {
    _id: string;
    sectionId?: string;
    className?: string;
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    URL?: string;
    jsonSchema?: JsonObject | string;
    description?: ReactNode;
};

export type CreateSectionProps = {
    sectionName: string;
    sectionDescription: string;
};

export type CreateEndpointProps = {
    type: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATHCH';
    URL?: string;
    jsonSchema?: JsonObject;
    description?: ReactNode;
    sectionId: string;
};
