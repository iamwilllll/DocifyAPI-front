import { api } from '../config';
import { useLoading, useSectionStore } from '../context';
import type { CreateSectionProps } from '../types';

export function useEditSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const editSection = async (id: string, data: CreateSectionProps) => {
        try {
            setIsLoading(true);
            await api.patch(`/sections/${id}`, data);
            console.log(data);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { editSection };
}
