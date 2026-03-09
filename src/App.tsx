import { useEffect } from 'react';
import { useLoading, useIsDeveloperMode } from '@/context';
import { useGetSections } from '@/hooks';
import { Header, Footer, SectionContainer } from '@/layout';
import { handleError } from '@/errors';
import { api } from '@/config';

export default function App() {
    const { isLoading, setIsLoading } = useLoading();
    const { changeDeveloperMode } = useIsDeveloperMode();
    useGetSections();

    useEffect(() => {
        async function initApp() {
            try {
                setIsLoading(true);

                const res = await api.get('/config');
                changeDeveloperMode(res.data.mode === 'production' ? false : true);
            } catch (err) {
                handleError(err);
            } finally {
                setIsLoading(false);
            }
        }

        initApp();
    }, [setIsLoading, changeDeveloperMode]);

    return (
        <>
            <div className={`bg-modal fixed z-100 size-full items-center justify-center ${isLoading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>

            <section className="flex h-full flex-col px-10 py-10 text-white">
                <Header />
                <SectionContainer className="flex-1" />
                <Footer />
            </section>
        </>
    );
}
