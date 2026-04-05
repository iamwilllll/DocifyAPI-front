import type { EndpointT } from '@/features/endpoint/types';
import { DeleteSectionForm } from '@/features/section/forms';
import { CreateEndpoint } from '@/features/section/components';
import { EndpointItems } from '@/features/endpoint/EndpointItems';
import { SectionHeader } from '@/features/section/components';
import { useIsDeveloperMode } from '@/shared/context';
import { useSection } from '@/features/section/hooks';
import { Modal } from '@/shared/components';

type SectionElementProps = {
    sectionId: string;
    name: string;
    description: string;
    endpoints: EndpointT[];
    itemsPerTab?: number;
};

export function SectionItem({ sectionId, name, description, endpoints, itemsPerTab = 10 }: SectionElementProps) {
    const { isDeveloperMode } = useIsDeveloperMode();
    const { state, actions } = useSection({ sectionId, endpoints, itemsPerTab });

    return (
        <>
            <Modal changeModalVisibility={() => actions.closeModal(false)} isModalVisible={state.isDeleteModalVisible}>
                <DeleteSectionForm
                    sectionName={name}
                    onCancel={() => actions.closeModal(false)}
                    onConfirm={actions.confirmDelete}
                />
            </Modal>

            <section id={sectionId} className="border-primary-border bg-primary-bg my-4 w-full overflow-hidden rounded border">
                <SectionHeader
                    name={name}
                    handleToggle={actions.toggle}
                    isOpen={state.isOpen}
                    description={description}
                    handleUpdate={actions.update}
                    handleDelete={actions.delete}
                />

                {state.isOpen && (
                    <section className="border-primary-border bg-primary-bg border-t p-5">
                        <div className="flex flex-col gap-6">
                            {state.groupedItems.length > 1 && (
                                <nav className="flex items-center">
                                    <ul className="flex flex-wrap gap-2">
                                        {state.groupedItems.map((_, index) => (
                                            <li key={`tab-${sectionId}-${index}`}>
                                                <button
                                                    onClick={() => actions.setActiveTab(index)}
                                                    className={`rounded px-3 py-1.5 text-sm transition ${
                                                        state.activeTab === index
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
                                {state.currentItems.map((endpoint) => (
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
