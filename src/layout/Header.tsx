import { useState } from 'react';
import { CreateSectionForm, Modal } from '@/components';
import { useIsDeveloperMode } from '@/context';

export function Header() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const { isDeveloperMode } = useIsDeveloperMode();

    return (
        <>
            <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                <CreateSectionForm changeModalVisibility={setIsModalVisible} />
            </Modal>

            <header className="mb-4 flex flex-col justify-between gap-3 space-y-3 md:mb-5 md:flex-row md:items-center md:gap-0">
                <h1 className="mb-0 text-center text-3xl font-bold tracking-wide uppercase md:text-4xl">
                    Auth API REST Documentation
                </h1>

                {isDeveloperMode && (
                    <button
                        className="h-10 w-30 rounded-lg border border-white/40 bg-white/10 px-3 py-1.5 text-sm text-white transition duration-300 hover:scale-105 hover:bg-white/20"
                        title="new section"
                        onClick={() => setIsModalVisible((prev) => (prev ? false : true))}
                    >
                        New section
                    </button>
                )}
            </header>
        </>
    );
}
