import { create } from 'zustand';
import type { ApiEndpointItemProps } from '../types';

interface EndpointsState {
    endpoints: ApiEndpointItemProps[];
    setEndpoints: (sections: ApiEndpointItemProps[]) => void;
}

export const useEndpointsStore = create<EndpointsState>((set) => ({
    endpoints: [],
    setEndpoints: (endpoints) => set(() => ({ endpoints })),
}));
