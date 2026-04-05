import { useState } from 'react';
import type { ActiveFormT } from '@/shared/types';
import { FormContext } from '@/shared/context';

export function FormProvider({ children }: { children: React.ReactNode }) {
    const [activeForm, setActiveForm] = useState<ActiveFormT>(null);

    return <FormContext.Provider value={{ activeForm, setActiveForm }}>{children}</FormContext.Provider>;
}
