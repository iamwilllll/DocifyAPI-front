import { useState, useMemo } from 'react';
import type { ApiEndpointItemProps } from '../../types';
import { chunkArray } from '../../helpers';
import { ApiEndpointItem, EditSectionForm, Modal, DeleteSectionForm, CreateEndpoint, SectionHeader } from '../index';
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
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

    const groupedItems = useMemo(() => chunkArray(endpoints, itemsPerTab), [endpoints, itemsPerTab]);

    const safeActiveTab = activeTab < groupedItems.length ? activeTab : 0;
    const currentItems = groupedItems[safeActiveTab] ?? [];

    const { deleteSection } = useDeleteSection();

    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleEdit = () => setIsModalVisible(true);
    const handleDelete = () => setIsDeleteModalVisible(true);
    const confirmDelete = () => {
        deleteSection(id);
        setIsDeleteModalVisible(false);
    };

    return (
        <>
            <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                <EditSectionForm changeModalVisibility={setIsModalVisible} id={id} />
            </Modal>

            <Modal changeModalVisibility={setIsDeleteModalVisible} isModalVisible={isDeleteModalVisible}>
                <DeleteSectionForm sectionName={name} onCancel={() => setIsDeleteModalVisible(false)} onConfirm={confirmDelete} />
            </Modal>

            <section id={id} className="my-4 w-full overflow-hidden rounded-lg border border-gray-800 bg-[#0f1117]">
                <SectionHeader
                    handleToggle={handleToggle}
                    isOpen={isOpen}
                    name={name}
                    description={description}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />

                {isOpen && (
                    <section className="border-t border-gray-800 bg-[#0c0e13] p-5">
                        <div className="flex flex-col gap-6">
                            {groupedItems.length > 1 && (
                                <nav className="flex items-center">
                                    <ul className="flex flex-wrap gap-2">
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

                            <div className="space-y-3">
                                {currentItems.map((endpoint) => (
                                    <article key={endpoint._id}>
                                        <ApiEndpointItem {...endpoint} sectionId={id} />
                                    </article>
                                ))}

                                <CreateEndpoint sectionId={id} />
                            </div>
                        </div>
                    </section>
                )}
            </section>
        </>
    );
}
