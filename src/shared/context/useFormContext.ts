import { createContext, useContext } from 'react';
import type { ActiveFormT } from '@/shared/types';

type FormContextT = {
    activeForm: ActiveFormT;
    setActiveForm: React.Dispatch<React.SetStateAction<ActiveFormT>>;
};

export const FormContext = createContext<FormContextT | null>(null);

export function useFormContext() {
    const context = useContext(FormContext);
    if (!context) throw new Error('useFormContext must be used within FormProvider');

    return context;
}
