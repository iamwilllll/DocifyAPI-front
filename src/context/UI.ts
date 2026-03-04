import { create } from 'zustand';

type ModalT = {
    isVisible: boolean;
    changeVisibility: () => void;
};

type LoadingT = {
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;
};

export const useModal = create<ModalT>()((set) => ({
    isVisible: false,
    changeVisibility: () => set((state) => ({ isVisible: !state.isVisible })),
}));

export const useLoading = create<LoadingT>()((set) => ({
    isLoading: false,
    setIsLoading: (value: boolean) => set(() => ({ isLoading: value })),
}));
