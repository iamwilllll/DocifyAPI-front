import { useEffect } from 'react';
import { useLoading, useIsDeveloperMode } from '@/context';
import { useGetSections } from '@/hooks';
import { Header, SectionContainer } from '@/layout';
import { handleError } from '@/errors';
import axios from 'axios';
import { developmentUrl, isDevMode } from '@/config';

export default function App() {
    const { isLoading, setIsLoading } = useLoading();
    const { changeDeveloperMode } = useIsDeveloperMode();
    const { fetchSections } = useGetSections();

    useEffect(() => {
        async function initApp() {
            try {
                setIsLoading(true);
                await fetchSections();

                const res = await axios.get(`${isDevMode ? developmentUrl : ''}/configuration_documentation_csm`);
                changeDeveloperMode(res.data.mode !== 'production');
            } catch (err) {
                handleError(err);
            } finally {
                setIsLoading(false);
            }
        }
        initApp();
    }, [setIsLoading, changeDeveloperMode, fetchSections]);

    return (
        <>
            <div className={`bg-modal fixed z-100 size-full items-center justify-center ${isLoading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>

            <section className="flex h-full flex-col px-10 py-10 text-white">
                <Header />
                <SectionContainer className="flex-1" />
            </section>
        </>
    );
}
