import { useState, useMemo } from 'react';
import type { ApiEndpointItemProps } from '../../types';
import { chunkArray } from '../../helpers';
import { ApiEndpointItem, EditSectionForm, Modal } from '../index';
import { useDeleteSection } from '../../hooks';

type SectionElementProps = {
    id: string;
    name: string;
    description: string;
    endpoints: ApiEndpointItemProps[];
    itemsPerTab?: number;
};

export default function SectionItem({ id, name, description, endpoints, itemsPerTab = 5 }: SectionElementProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const groupedItems = useMemo(() => chunkArray(endpoints, itemsPerTab), [endpoints, itemsPerTab]);

    const safeActiveTab = activeTab < groupedItems.length ? activeTab : 0;
    const currentItems = groupedItems[safeActiveTab] ?? [];

    const { deleteSection } = useDeleteSection();
    const handleToggle = () => setIsOpen((prev) => !prev);

    const handleEdit = () => setIsModalVisible(true);

    const handleDelete = () => {
        const sure = confirm('Are you sure you want to delete this section?');
        if (!sure) return;
        deleteSection(id);
    };

    return (
        <>
            <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                <EditSectionForm changeModalVisibility={setIsModalVisible} id={id} />
            </Modal>

            <section id={id} className="my-4 w-full overflow-hidden rounded-xl border border-gray-800 bg-[#0f1117]">
                <article className="flex h-15 items-center gap-2">
                    <button
                        onClick={handleToggle}
                        className={`m-auto flex h-full min-w-0 flex-1 items-center transition ${isOpen ? 'rounded-t-xl' : 'rounded-xl'}`}
                    >
                        <div className="m-auto flex h-full w-56 items-center justify-center rounded-tl-xl bg-white">
                            <h2 title={name} className="w-full shrink-0 truncate px-5 py-3 text-center font-semibold text-black">
                                {name}
                            </h2>
                        </div>

                        <p className="hidden flex-1 truncate pl-6 text-left text-sm text-gray-400 md:block">{description}</p>
                    </button>

                    <div className="flex gap-2 pr-5">
                        <button
                            onClick={handleEdit}
                            className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/20"
                        >
                            Edit
                        </button>

                        <button
                            onClick={handleDelete}
                            className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/20"
                        >
                            Delete
                        </button>
                    </div>
                </article>

                {isOpen && (
                    <section className="border-t border-gray-800 bg-[#0c0e13] p-5">
                        {groupedItems.length > 1 && (
                            <nav>
                                <ul className="mb-5 flex flex-wrap justify-end gap-2">
                                    {groupedItems.map((_, index) => (
                                        <li key={`tab-${id}-${index}`}>
                                            <button
                                                onClick={() => setActiveTab(index)}
                                                className={`rounded-md px-3 py-1.5 text-sm transition ${
                                                    safeActiveTab === index
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                                                }`}
                                            >
                                                Tab {index + 1}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}

                        <section className="space-y-3">
                            {currentItems.map((endpoint) => (
                                <article key={endpoint._id}>
                                    <ApiEndpointItem {...endpoint} />
                                </article>
                            ))}
                        </section>
                    </section>
                )}
            </section>
        </>
    );
}
