import { create } from 'zustand';

type Alert = {
    severity: 'error' | 'warning' | 'info' | 'success';
    message: string;
    autoHideDuration?: number; // Optional: duration in milliseconds to auto-hide the alert
};

interface AlertState {
    alerts: Alert[];
    addAlert: (alert: Alert) => void;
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
