import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { CreatedSectionOptions } from '@/types';
import { handleError } from '@/errors';

export function useCreateSection() {
    const { setIsLoading } = useLoading();
    const { setSections } = useSectionStore();

    const createSection = async ({ sectionName, sectionDescription }: CreatedSectionOptions) => {
        try {
            setIsLoading(true);
            await api.post('/sections', { sectionName, sectionDescription });

            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createSection };
}
