import { useCallback } from 'react';
import { api } from '@/shared/config';
import { useLoading, useSectionStore } from '@/shared/context';
import { showError } from '@/shared/errors';

export function useGetSections() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const fetchSections = useCallback(async () => {
        try {
            setIsLoading(true);
            const res = await api.get('/sections');
            setSections(res.data.sections || []);
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    }, [setIsLoading, setSections]);

    const getSectionById = useCallback(
        async ({ sectionId }: { sectionId: string }) => {
            try {
                setIsLoading(true);
                const res = await api.get(`/sections/${sectionId}`);
                return res.data.section;
            } catch (err) {
                showError(err);
                return null;
            } finally {
                setIsLoading(false);
            }
        },
        [setIsLoading]
    );

    return { fetchSections, getSectionById };
}
