import { useState } from 'react';
import type { ActiveFormType } from '@/types';
import { FormContext } from '@/context';

export function FormProvider({ children }: { children: React.ReactNode }) {
    const [activeForm, setActiveForm] = useState<ActiveFormType>(null);

    return <FormContext.Provider value={{ activeForm, setActiveForm }}>{children}</FormContext.Provider>;
}
