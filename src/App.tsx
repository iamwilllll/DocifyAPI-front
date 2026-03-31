import { useEffect } from 'react';
import { useLoading, useIsDeveloperMode, useAlertStore } from '@/context';
import { useGetSections } from '@/hooks';
import { Header, SectionContainer } from '@/layout';
import { showError } from '@/errors';
import axios from 'axios';
import { base, title } from '@/config';
import { Alert } from '@mui/material';
import { FormContainer } from '@/components';
import { FormProvider } from '@/providers';

export default function App() {
    const { isLoading, setIsLoading } = useLoading();
    const { isDeveloperMode, changeDeveloperMode } = useIsDeveloperMode();
    const { fetchSections } = useGetSections();
    const { alerts } = useAlertStore();

    useEffect(() => {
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
        initApp();
    }, [setIsLoading, changeDeveloperMode, fetchSections]);

    return (
        <>
            <div className={`bg-modal fixed z-100 size-full items-center justify-center ${isLoading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>

            <div className="pointer-events-none fixed z-10 flex size-full flex-col items-end justify-end gap-3 p-5">
                {alerts.map((alert, index) => (
                    <Alert key={index} severity={alert.severity} className="z-90">
                        {alert.message}
                    </Alert>
                ))}
            </div>

            <FormProvider>
                <section className="mx-auto flex w-full max-w-450 flex-col p-5 lg:h-screen">
                    <Header title={title} />

                    <div className="flex flex-1 flex-col-reverse gap-5 overflow-hidden md:flex-row">
                        <div
                            className={`border-primary-border flex min-h-100 flex-col overflow-hidden rounded border ${isDeveloperMode ? 'w-1/2' : 'lg:w-full'}`}
                        >
                            <SectionContainer className="flex-1 space-y-4 overflow-y-scroll p-5" />
                        </div>

                        <FormContainer className={`${isDeveloperMode ? 'flex w-1/2' : 'hidden'}`} />
                    </div>
                </section>
            </FormProvider>
        </>
    );
}
