import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { UpdatedEndpointOptions } from '@/types';
import { showError } from '@/errors';

export function useUpdateEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const updateEndpoint = async ({ sectionId, endpointId, updatedEndpointData }: UpdatedEndpointOptions) => {
        try {
            setIsLoading(true);
            const parsedJsonSchema = updatedEndpointData.jsonSchema ? JSON.parse(updatedEndpointData.jsonSchema as string) : {};

            await api.patch(`/sections/${sectionId}/endpoints/${endpointId}`, {
                ...updatedEndpointData,
                jsonSchema: parsedJsonSchema,
            });
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { updateEndpoint };
}
