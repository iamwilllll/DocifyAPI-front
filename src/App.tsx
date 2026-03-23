import { useEffect } from 'react';
import { useLoading, useIsDeveloperMode, useAlertStore } from '@/context';
import { useGetSections } from '@/hooks';
import { Header, SectionContainer } from '@/layout';
import { showError } from '@/errors';
import axios from 'axios';
import { developmentUrl, isDevMode } from '@/config';
import { Alert } from '@mui/material';

export default function App() {
    const { isLoading, setIsLoading } = useLoading();
    const { changeDeveloperMode } = useIsDeveloperMode();
    const { fetchSections } = useGetSections();
    const { alerts } = useAlertStore();

    useEffect(() => {
        async function initApp() {
            try {
                setIsLoading(true);
                await fetchSections();
                const res = await axios.get(`${isDevMode ? developmentUrl : ''}/configuration_documentation_csm`);
                changeDeveloperMode(res.data.mode !== 'production');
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

            <section className="flex h-full flex-col px-10 py-10 text-white">
                <Header />
                <SectionContainer className="flex-1" />
            </section>
        </>
    );
}
