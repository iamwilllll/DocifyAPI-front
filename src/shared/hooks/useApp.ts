import axios from 'axios';
import { base } from '@/shared/config';
import { useLoading, useIsDeveloperMode } from '@/shared/context';
import { showError } from '@/shared/errors';
import { useGetSections } from '@/features/section/hooks';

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
