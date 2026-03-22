import { useState, useMemo } from 'react';
import type { EndpointOptions } from '@/types';
import { chunkArray } from '@/helpers';
import { EndpointItems, EditSectionForm, Modal, DeleteSectionForm, CreateEndpoint, SectionHeader } from '@/components';
import { useDeleteSection } from '@/hooks';
import { useIsDeveloperMode } from '@/context';
type SectionElementProps = {
    sectionId: string;
    name: string;
    description: string;
    endpoints: EndpointOptions[];
    itemsPerTab?: number;
};

export function SectionItem({ sectionId, name, description, endpoints, itemsPerTab = 10 }: SectionElementProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

    const { deleteSection } = useDeleteSection();
    const { isDeveloperMode } = useIsDeveloperMode();

    const groupedItems = useMemo(() => chunkArray(endpoints, itemsPerTab), [endpoints, itemsPerTab]);
    const safeActiveTab = activeTab < groupedItems.length ? activeTab : 0;
    const currentItems = groupedItems[safeActiveTab] ?? [];

    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleEdit = () => setIsEditModalVisible(true);
    const handleDelete = () => setIsDeleteModalVisible(true);
    const confirmDelete = () => {
        deleteSection({ sectionId });
        setIsDeleteModalVisible(false);
    };

    return (
        <>
            <Modal changeModalVisibility={setIsEditModalVisible} isModalVisible={isEditModalVisible}>
                <EditSectionForm changeModalVisibility={setIsEditModalVisible} sectionId={sectionId} />
            </Modal>

            <Modal changeModalVisibility={setIsDeleteModalVisible} isModalVisible={isDeleteModalVisible}>
                <DeleteSectionForm sectionName={name} onCancel={() => setIsDeleteModalVisible(false)} onConfirm={confirmDelete} />
            </Modal>

            <section id={sectionId} className="my-4 w-full overflow-hidden rounded-lg border border-gray-800 bg-[#0f1117]">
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
                                            <li key={`tab-${sectionId}-${index}`}>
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
                                        <EndpointItems {...endpoint} endpointId={endpoint._id} sectionId={sectionId} />
                                    </article>
                                ))}

                                {isDeveloperMode && <CreateEndpoint sectionId={sectionId} />}
                            </div>
                        </div>
                    </section>
                )}
            </section>
        </>
    );
}
