import { useState } from 'react';
import type { ApiEndpointItemProps } from '../../types';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const typeStyles: Record<ApiEndpointItemProps['type'], string> = {
    POST: 'text-green-400',
    GET: 'text-blue-400',
    PUT: 'text-yellow-400',
    DELETE: 'text-red-400',
};

export function ApiEndpointItem({ className = '', type = 'POST', jsonSchema, URL, description }: ApiEndpointItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`rounded-lg border border-gray-800 ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center gap-4 px-4 py-3 text-left transition hover:bg-white/5"
            >
                <span className={`w-16 text-sm font-semibold ${typeStyles[type]}`}>{type}</span>

                <code className="flex-1 truncate text-sm text-gray-300">{URL ?? window.location.href}</code>
            </button>

            {isOpen && (
                <div className="space-y-3 border-t border-gray-800 p-4">
                    {description && <p className="text-sm text-gray-400">{description}</p>}

                    {jsonSchema && (
                        <SyntaxHighlighter
                            language="json"
                            style={vscDarkPlus}
                            customStyle={{
                                margin: 0,
                                borderRadius: '8px',
                                fontSize: '0.85rem',
                            }}
                        >
                            {JSON.stringify(jsonSchema, null, 2)}
                        </SyntaxHighlighter>
                    )}
                </div>
            )}
        </div>
    );
}
