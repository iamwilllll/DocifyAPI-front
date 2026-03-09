import { api } from '../config';
import { useLoading, useSectionStore } from '../context';
import type { ApiEndpointItemProps } from '../types';

export function useCreateEndpoint() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const createEndpoints = async ({ _id, method, URL, jsonSchema, description }: ApiEndpointItemProps) => {
        try {
            setIsLoading(true);
            await api.post(`/sections/${_id}/endpoints`, { method, URL, jsonSchema, description });
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return { createEndpoints };
}
