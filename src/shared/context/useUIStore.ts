import { create } from 'zustand';
import type { ModalT, LoadingT, IsDeveloperModeT } from '@/shared/types';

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
