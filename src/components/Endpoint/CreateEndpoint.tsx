import { Modal, CreateEndpointForm } from '@/components';
import { useState } from 'react';

type CreateEndpointProps = {
    sectionId: string;
};

export function CreateEndpoint({ sectionId }: CreateEndpointProps) {
    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
        <>
            <button
                className="h-10 w-full rounded-lg bg-gray-300 font-semibold text-black transition hover:scale-101"
                onClick={() => setIsModalVisible(true)}
            >
                Create new endpoint
            </button>

            <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                <CreateEndpointForm changeModalVisibility={setIsModalVisible} sectionId={sectionId} />
            </Modal>

            <Modal changeModalVisibility={setIsModalVisible} isModalVisible={isModalVisible}>
                <CreateEndpointForm changeModalVisibility={setIsModalVisible} sectionId={sectionId} />
            </Modal>
        </>
    );
}
