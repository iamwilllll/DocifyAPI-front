import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';
import type { CreateEndpointOptions } from '@/features/endpoint/types';

export function useCreateEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const createEndpoints = async ({ sectionId, method, URL, jsonSchema, description }: CreateEndpointOptions) => {
        try {
            setIsLoading(true);
            const parsedJsonSchema = jsonSchema ? JSON.parse(jsonSchema as string) : {};

            await api.post(`/sections/${sectionId}/endpoints`, {
                method,
                URL,
                jsonSchema: parsedJsonSchema,
                description,
            });

            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createEndpoints };
}
