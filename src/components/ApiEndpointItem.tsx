import { useState } from 'react';
import type { ApiEndpointItemProps } from '../types';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const typeStyles: Record<ApiEndpointItemProps['type'], string> = {
    POST: 'text-post',
    GET: 'text-get',
    PUT: 'text-put',
    DELETE: 'text-delete',
};

export function ApiEndpointItem({ className = '', type = 'POST', JsonSchema, URL, description }: ApiEndpointItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`mx-10 my-1 h-full min-h-12  rounded-xl border border-current ${typeStyles[type]} ${className} `}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`flex h-full min-h-12 cursor-pointer items-center rounded-t-xl bg-current/20 ${typeStyles[type]} ${!isOpen ? 'rounded-xl' : ''}`}
            >
                <div
                    className={`flex h-full w-full  min-w-20 rounded-xl md:rounded-tl-xl bg-current md:w-30 ${typeStyles[type]} ${!isOpen ? 'md:rounded-l-xl' : ''} `}
                >
                    <p
                        className={`my-auto flex min-h-12 w-full items-center justify-center p-1 text-center font-semibold text-white md:text-lg`}
                    >
                        {type}
                    </p>
                </div>

                <p className="w-full overflow-x-scroll hidden md:block text-white md:overflow-auto md:pl-10">
                    {URL ? URL : window.location.href}
                </p>
            </div>

            {isOpen && (
                <div className={`border border-current/30 p-5 text-black ${typeStyles[type]} ${isOpen ? 'rounded-b-xl' : ''}`}>
                    {description && <p className="h-10 text-white">{description}</p>}

                    <div className="overflow-x-auto rounded-xl border border-[#333] bg-[#1e1e1e] p-3.75 font-['Consolas','Monaco','Courier_New',monospace] leading-relaxed text-[#d4d4d4] shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                        {JsonSchema && (
                            <SyntaxHighlighter language="json" style={vscDarkPlus}>
                                {JSON.stringify(JsonSchema, null, 2)}
                            </SyntaxHighlighter>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
