import { createContext, useContext } from 'react';
import type { ActiveFormType } from '@/types';

type FormContextType = {
    activeForm: ActiveFormType;
    setActiveForm: React.Dispatch<React.SetStateAction<ActiveFormType>>;
};

export const FormContext = createContext<FormContextType | null>(null);

export function useFormContext() {
    const context = useContext(FormContext);
    if (!context) throw new Error('useFormContext must be used within FormProvider');
    return context;
}
