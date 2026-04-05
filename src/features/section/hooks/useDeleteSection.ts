import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';
import type { DeleteSectionOptions } from '@/features/section/types';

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
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteSection };
}
