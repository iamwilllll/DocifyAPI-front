import { api } from '../config';
import { useLoading, useSectionStore } from '../context';
import type { ApiEndpointItemProps } from '../types';

export function useEditEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const editEndpoint = async (sectionId: string, endpointId: string, data: ApiEndpointItemProps) => {
        try {
            setIsLoading(true);
            await api.patch(`/sections/${sectionId}/endpoints/${endpointId}`, data);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { editEndpoint };
}
