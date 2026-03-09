import { useCallback } from 'react';
import { api } from '@/config';
import { useLoading, useSectionStore } from '@/context';

export function useGetSections() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    const fetchSections = useCallback(async () => {
        try {
            setIsLoading(true);
            const res = await api.get('/sections');
            setSections(res.data.sections);
        } catch (err) {
            console.error(err);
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
                console.error(err);
                return null;
            } finally {
                setIsLoading(false);
            }
        },
        [setIsLoading]
    );

    return { fetchSections, getSectionById };
}
