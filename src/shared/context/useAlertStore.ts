import { create } from 'zustand';
import type { AlertT } from '@/shared/types';

interface AlertState {
    alerts: AlertT[];
    addAlert: (alert: AlertT) => void;
}

export const useAlertStore = create<AlertState>((set) => ({
    alerts: [],
    addAlert: (alert) => {
        alert.autoHideDuration = alert.autoHideDuration || 5000;
        set((state) => ({ alerts: [...state.alerts, alert] }));

        if (alert.autoHideDuration) {
            setTimeout(() => {
                set((state) => ({ alerts: state.alerts.filter((a) => a !== alert) }));
            }, alert.autoHideDuration);
        }
    },
}));
