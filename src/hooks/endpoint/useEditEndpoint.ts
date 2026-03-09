import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { UpdatedEndpointOptions } from '@/types';
import { handleError } from '@/errors';

export function useEditEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const editEndpoint = async ({ sectionId, endpointId, updatedEndpointData }: UpdatedEndpointOptions) => {
        try {
            setIsLoading(true);
            await api.patch(`/sections/${sectionId}/endpoints/${endpointId}`, updatedEndpointData);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { editEndpoint };
}
