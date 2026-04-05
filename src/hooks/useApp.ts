import { useLoading, useIsDeveloperMode } from '@/context';
import { useGetSections } from '@/hooks';
import { showError } from '@/errors';
import axios from 'axios';
import { base } from '@/config';

export function useApp() {
    const { setIsLoading } = useLoading();
    const { changeDeveloperMode } = useIsDeveloperMode();
    const { fetchSections } = useGetSections();

    async function initApp() {
        try {
            setIsLoading(true);
            await fetchSections();
            const res = await axios.get(`${base}/configuration_documentation_csm`);
            changeDeveloperMode(res.data.mode === 'development');
        } catch (err) {
            showError(err);
        } finally {
            setIsLoading(false);
        }
    }

    return { initApp };
}
