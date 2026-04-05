export type ModalT = {
    isVisible: boolean;
    changeVisibility: () => void;
};

export type LoadingT = {
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;
};

export type IsDeveloperModeT = {
    isDeveloperMode: boolean;
    changeDeveloperMode: (value: boolean) => void;
};

export type AlertT = {
    severity: 'error' | 'warning' | 'info' | 'success';
    message: string;
    autoHideDuration?: number;
};

export type ActiveFormT = {
    component: React.ElementType;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    props?: any;
} | null;
