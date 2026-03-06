import { useState } from 'react';
import { useLoading } from './context';
import { useGetSections } from './hooks/useGetSections';
import { Header, Footer, SectionContainer } from './layout';
import { CreateSectionForm, Modal } from './components';

export default function App() {
    const { isLoading } = useLoading();
    useGetSections();
    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
        <>
            <div className={`bg-modal fixed z-100 size-full items-center justify-center ${isLoading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>
            <div className="flex h-full flex-col px-10 py-10 text-white">
                <Header />

                <button
                    className="fixed right-10 bottom-10 rounded-2xl bg-white px-5 py-2.5 text-black shadow-[0_0_15px_#ffffff6a] duration-300 hover:scale-105 hover:shadow-[0_0_25px_#ffffff6a]"
                    title="new section"
                    onClick={() => setIsModalVisible((prev) => (prev ? false : true))}
                >
                    New section
                </button>

                <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                    <CreateSectionForm changeModalVisibility={setIsModalVisible} />
                </Modal>

                <SectionContainer className="flex-1" />
                <Footer />
            </div>
        </>
    );
}
