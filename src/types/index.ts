import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };

export type ApiEndpointItemProps = {
    _id?: string;
    className?: string;
    type: 'POST' | 'GET' | 'PUT' | 'DELETE';
    URL?: string;
    jsonSchema?: JsonObject;
    description?: ReactNode;
};

export type CreateSectionProps = {
    sectionName: string;
    sectionDescription: string;
};

export type createEndpointProps = {
    type: 'POST' | 'GET' | 'PUT' | 'DELETE';
    URL?: string;
    jsonSchema?: JsonObject;
    description?: ReactNode;
};
