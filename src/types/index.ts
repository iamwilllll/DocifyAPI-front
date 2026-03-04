import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };

export type ApiEndpointItemProps = {
    className?: string;
    type: 'POST' | 'GET' | 'PUT' | 'DELETE';
    URL?: string;
    JsonSchema?: JsonObject;
    description?: ReactNode;
};

export type createSectionProps = {
    sectionName: string;
    sectionDescription: string;
};

export type createEndpointProps = {
    type: 'POST' | 'GET' | 'PUT' | 'DELETE';
    URL?: string;
    JsonSchema?: JsonObject;
    description?: ReactNode;
};
