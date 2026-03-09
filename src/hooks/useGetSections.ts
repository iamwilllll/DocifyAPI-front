import { useEffect } from 'react';
import { api } from '../config';
import { useLoading, useSectionStore } from '../context';

export function useGetSections() {
    const { setSections } = useSectionStore();
    const { setIsLoading } = useLoading();

    useEffect(() => {
        async function fetchSections() {
            try {
                setIsLoading(true);

                const res = await api.get('/sections');
                setSections(res.data.sections);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchSections();
    }, [setIsLoading, setSections]);
}
