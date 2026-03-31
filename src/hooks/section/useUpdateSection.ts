import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { UpdatedSectionOptions } from '@/types';
import { showError } from '@/errors';

export function useUpdateSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const updateSection = async ({ sectionId, updatedSectionData }: UpdatedSectionOptions) => {
        try {
            setIsLoading(true);
            await api.patch(`/sections/${sectionId}`, updatedSectionData);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { updateSection };
}
