import { Alert } from '@mui/material';
import { useLoading, useIsDeveloperMode, useAlertStore } from '@/shared/context';
import { useApp } from '@/shared/hooks';
import { Header } from '@/shared/layout';
import { title } from '@/shared/config';
import { FormContainer } from '@/shared/components';
import { FormProvider } from '@/core/providers';
import { useEffect } from 'react';

import { SectionContainer } from '@/features/section/components/SectionContainer';

export default function App() {
    const { isLoading } = useLoading();
    const { isDeveloperMode } = useIsDeveloperMode();
    const { alerts } = useAlertStore();
    const { initApp } = useApp();

    useEffect(() => {
        initApp();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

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
                <section className="mx-auto flex w-full max-w-450 flex-col p-5 md:h-screen">
                    <Header title={title} />

                    <div className="flex flex-1 flex-col-reverse gap-5 overflow-hidden md:flex-row">
                        <div
                            className={`border-primary-border flex min-h-100 flex-col overflow-hidden rounded border ${isDeveloperMode ? 'md:w-1/2' : 'md:w-full'}`}
                        >
                            <SectionContainer className="flex-1 space-y-4 overflow-y-scroll p-5" />
                        </div>

                        <FormContainer className={`${isDeveloperMode ? 'flex md:w-1/2' : 'hidden'}`} />
                    </div>
                </section>
            </FormProvider>
        </>
    );
}
