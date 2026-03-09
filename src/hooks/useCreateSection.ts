import { api } from '../config';
import { useLoading, useSectionStore } from '../context';
import type { CreateSectionProps } from '../types';

export function useCreateSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const createSection = async ({ sectionName, sectionDescription }: CreateSectionProps) => {
        try {
            setIsLoading(true);
            await api.post('/sections', { sectionName, sectionDescription });
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createSection };
}
