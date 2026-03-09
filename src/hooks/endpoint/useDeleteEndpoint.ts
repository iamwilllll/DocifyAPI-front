import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { DeleteEndpointOptions } from '@/types';
import { handleError } from '@/errors';

export function useDeleteEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const deleteEndpoint = async ({ sectionId, endpointId }: DeleteEndpointOptions) => {
        try {
            setIsLoading(true);
            await api.delete(`/sections/${sectionId}/endpoints/${endpointId}`);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteEndpoint };
}
