import { api } from '../config';
import { useLoading, useSectionStore } from '../context';

export function useDeleteEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const deleteEndpoint = async (endpointId: string, sectionId: string) => {
        try {
            setIsLoading(true);
            const rest = await api.delete(`/sections/${sectionId}/endpoints/${endpointId}`);
            console.log(rest);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteEndpoint };
}
