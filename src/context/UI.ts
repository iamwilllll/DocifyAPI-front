import { create } from 'zustand';

type ModalT = {
    isVisible: boolean;
    changeVisibility: () => void;
};

type LoadingT = {
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;
};

type IsDeveloperModeT = {
    isDeveloperMode: boolean;
    changeDeveloperMode: (value: boolean) => void;
};

export const useModal = create<ModalT>()((set) => ({
    isVisible: false,
    changeVisibility: () => set((state) => ({ isVisible: !state.isVisible })),
}));

export const useIsDeveloperMode = create<IsDeveloperModeT>()((set) => ({
    isDeveloperMode: false,
    changeDeveloperMode: (value: boolean) => set(() => ({ isDeveloperMode: value })),
}));

export const useLoading = create<LoadingT>()((set) => ({
    isLoading: false,
    setIsLoading: (value: boolean) => set(() => ({ isLoading: value })),
}));
