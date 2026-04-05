import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';
import type { UpdatedEndpointOptions } from '@/features/endpoint/types';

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
