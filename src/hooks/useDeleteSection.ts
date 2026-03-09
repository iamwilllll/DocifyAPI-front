import { api } from '../config';
import { useLoading, useSectionStore } from '../context';

export function useDeleteSection() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const deleteSection = async (id: string) => {
        try {
            setIsLoading(true);
            await api.delete(`/sections/${id}`);

            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteSection };
}
