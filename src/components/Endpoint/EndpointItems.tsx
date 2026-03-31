import { useState, type ReactNode } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { DeleteSectionForm, Modal, UpdateEndpointForm } from '@/components';
import type { JsonObject } from '@/types';
import { useDeleteEndpoint } from '@/hooks';
import { useIsDeveloperMode } from '@/context';
import { useFormContext } from '@/context';

type EndpointItemsProps = {
    className?: string;
    endpointId: string;
    sectionId: string;
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    URL: string;
    jsonSchema?: JsonObject | string;
    description?: ReactNode;
};

const MethodStyles: Record<EndpointItemsProps['method'], string> = {
    POST: 'text-green-400',
    GET: 'text-blue-400',
    PUT: 'text-yellow-400',
    DELETE: 'text-red-400',
    PATCH: 'text-orange-400',
};

export function EndpointItems({
    className = '',
    method,
    jsonSchema,
    URL,
    description,
    endpointId,
    sectionId,
}: EndpointItemsProps) {
    const { deleteEndpoint } = useDeleteEndpoint();
    const { isDeveloperMode } = useIsDeveloperMode();
    const [isOpen, setIsOpen] = useState(false);
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

    const { setActiveForm } = useFormContext();

    const handleUpdate = () => setActiveForm({ component: UpdateEndpointForm, props: { sectionId, endpointId } });
    const handleDelete = () => setIsDeleteModalVisible(true);
    const confirmDelete = () => {
        deleteEndpoint({ endpointId, sectionId });
        setIsDeleteModalVisible(false);
    };

    return (
        <>
            <Modal changeModalVisibility={setIsDeleteModalVisible} isModalVisible={isDeleteModalVisible}>
                <DeleteSectionForm onCancel={() => setIsDeleteModalVisible(false)} onConfirm={confirmDelete} />
            </Modal>

            <article className={`border-primary-border rounded border bg-current/10 ${className} ${MethodStyles[method]}`}>
                <header className="flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex flex-1 items-center gap-4 px-4 py-3 text-left transition hover:bg-white/5"
                    >
                        <strong className={`w-16 text-sm ${MethodStyles[method]}`}>{method}</strong>

                        <code className="text-primary-text/70 flex-1 truncate text-sm">{URL ?? window.location.href}</code>
                    </button>

                    {isDeveloperMode && (
                        <aside className="flex shrink-0 items-center gap-2 pr-4">
                            <button
                                onClick={handleUpdate}
                                className="rounded border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/20"
                            >
                                Update
                            </button>

                            <button
                                onClick={handleDelete}
                                className="rounded border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/20"
                            >
                                Delete
                            </button>
                        </aside>
                    )}
                </header>

                {isOpen && (
                    <section className="border-primary-border space-y-3 border-t p-4">
                        {description && <p className="text-secondary-text text-sm">{description}</p>}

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
                    </section>
                )}
            </article>
        </>
    );
}
