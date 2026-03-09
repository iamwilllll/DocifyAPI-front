import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';
import type { CreateEndpointOptions } from '@/types';
import { handleError } from '@/errors';

export function useCreateEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const createEndpoints = async ({ sectionId, method, URL, jsonSchema, description }: CreateEndpointOptions) => {
        try {
            setIsLoading(true);

            await api.post(`/sections/${sectionId}/endpoints`, { method, URL, jsonSchema, description });
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createEndpoints };
}
