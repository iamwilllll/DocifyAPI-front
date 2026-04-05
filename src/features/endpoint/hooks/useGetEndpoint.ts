import { useCallback } from 'react';
import { api } from '@/shared/config';
import { useLoading } from '@/shared/context';
import { showError } from '@/shared/errors';

export function useGetEndpoint() {
    const { setIsLoading } = useLoading();

    const getEndpointById = useCallback(
        async ({ sectionId, endpointId }: { sectionId: string; endpointId: string }) => {
            try {
                setIsLoading(true);
                const res = await api.get(`/sections/${sectionId}/endpoints/${endpointId}`);
                return res.data.endpoint;
            } catch (err) {
                showError(err);
                return null;
            } finally {
                setIsLoading(false);
            }
        },
        [setIsLoading]
    );

    return { getEndpointById };
}
