import { handleError } from './handleError';
import { useAlertStore } from '@/context';

export function showError(error: unknown) {
    const { addAlert } = useAlertStore.getState();

    const parsedError = handleError(error);

    addAlert({
        severity: 'error',
        message: parsedError.message,
        autoHideDuration: 3000,
    });
}
