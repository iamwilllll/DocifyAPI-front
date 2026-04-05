import { chunkArray } from '@/helpers';
import { useDeleteSection } from '@/hooks';
import { useFormContext } from '@/context';
import type { EndpointOptions } from '@/types';
import { useMemo, useState } from 'react';
import { UpdateSectionForm } from '../../components/Section/Forms/UpdateSectionForm';

type SectionElementProps = {
    endpoints: EndpointOptions[];
    sectionId: string;
    itemsPerTab: number;
};

export function useSection({ endpoints, sectionId, itemsPerTab }: SectionElementProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

    const { setActiveForm } = useFormContext();
    const { deleteSection } = useDeleteSection();

    const groupedItems = useMemo(() => chunkArray(endpoints, itemsPerTab), [endpoints, itemsPerTab]);
    const safeActiveTab = activeTab < groupedItems.length ? activeTab : 0;
    const currentItems = groupedItems[safeActiveTab] ?? [];

    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleUpdate = () => setActiveForm({ component: UpdateSectionForm, props: { sectionId } });
    const handleDelete = () => setIsDeleteModalVisible(true);
    const confirmDelete = () => {
        deleteSection({ sectionId });
        setIsDeleteModalVisible(false);
    };

    const closeModal = (value: boolean) => setIsDeleteModalVisible(value);

    return {
        state: {
            isOpen,
            activeTab: safeActiveTab,
            isDeleteModalVisible,
            currentItems,
            groupedItems,
        },
        actions: {
            setActiveTab,
            toggle: handleToggle,
            update: handleUpdate,
            delete: handleDelete,
            confirmDelete,
            closeModal,
        },
    };
}
