import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';
import type { SectionOptionsT } from '@/features/section/types';

export function useCreateSection() {
    const { setIsLoading } = useLoading();
    const { setSections } = useSectionStore();

    const createSection = async ({ sectionName, sectionDescription }: SectionOptionsT) => {
        try {
            setIsLoading(true);
            await api.post('/sections', { sectionName, sectionDescription });

            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createSection };
}
