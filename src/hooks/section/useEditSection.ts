import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { UpdatedSectionOptions } from '@/types';
import { handleError } from '@/errors';

export function useEditSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const editSection = async ({ sectionId, updatedSectionData }: UpdatedSectionOptions) => {
        try {
            setIsLoading(true);
            await api.patch(`/sections/${sectionId}`, updatedSectionData);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { editSection };
}
