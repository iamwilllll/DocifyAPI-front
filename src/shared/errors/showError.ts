import { useAlertStore } from '@/shared/context';

export function showError(error: unknown) {
    const { addAlert } = useAlertStore.getState();

    addAlert({
        severity: 'error',
        message: (error as Error).message,
        autoHideDuration: 3000,
    });
}
