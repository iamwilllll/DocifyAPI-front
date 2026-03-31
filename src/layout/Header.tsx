import { CreateSectionForm } from '@/components';
import { useFormContext, useIsDeveloperMode } from '@/context';
import { useEffect } from 'react';
type HeaderProps = { title?: string };

export function Header({ title = 'API REST Documentation' }: HeaderProps) {
    const { setActiveForm } = useFormContext();
    const { isDeveloperMode } = useIsDeveloperMode();

    useEffect(() => setActiveForm({ component: CreateSectionForm }), [setActiveForm]);

    return (
        <>
            <header className="mb-4 flex flex-col justify-center gap-3 space-y-3 md:mb-5 md:flex-row md:items-center md:justify-between md:gap-0">
                <h1 className="text-primary-text mb-0 text-center text-3xl font-bold tracking-wide uppercase md:text-4xl">
                    {title}
                </h1>

                {isDeveloperMode && (
                    <button
                        className="border-border-section bg-bg-section-header text-secondary-text lg:text-md hover:bg-bg-section-header /20 h-10 w-full rounded border px-3 py-1.5 text-sm font-semibold uppercase transition duration-300 hover:scale-105 md:w-30"
                        title="new section"
                        onClick={() => setActiveForm({ component: CreateSectionForm })}
                    >
                        New section
                    </button>
                )}
            </header>
        </>
    );
}
