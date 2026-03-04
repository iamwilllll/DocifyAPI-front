import type { ReactNode } from 'react';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };

export type HttpRequestItemProps = {
    className?: string;
    type: 'POST' | 'GET' | 'PUT' | 'DELETE';
    URL?: string;
    JsonSchema?: JsonObject;
    description?: ReactNode;
};
