import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { DeleteSectionOptions } from '@/types';
import { handleError } from '@/errors';

export function useDeleteSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const deleteSection = async ({ sectionId }: DeleteSectionOptions) => {
        try {
            setIsLoading(true);
            await api.delete(`/sections/${sectionId}`);

            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteSection };
}
