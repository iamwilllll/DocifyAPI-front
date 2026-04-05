import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';
import type { DeleteEndpointOptions } from '@/features/endpoint/types';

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
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { deleteEndpoint };
}
