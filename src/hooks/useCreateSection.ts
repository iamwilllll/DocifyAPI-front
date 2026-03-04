import { api } from '../config';
import { useLoading, useSectionStore } from '../context';
import type { createSectionProps } from '../types';

export function useCreateSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const createSection = async ({ sectionName, sectionDescription }: createSectionProps) => {
        try {
            setIsLoading(true);
            await api.post('/sections', { sectionName, sectionDescription });
            setSections(await api.get('/sections'));
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createSection };
}
