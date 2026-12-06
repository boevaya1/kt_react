import { create } from 'zustand';
import axios from 'axios';
import { apiClient } from '../api/apiClient';
import type { Product } from '../types/product';

type RequestState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'success' };

interface ProductStore {
    products: Product[];
    requestState: RequestState;
    fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
    products: [],
    requestState: { status: 'idle' },

    fetchProducts: async () => {
        set({ requestState: { status: 'loading' } });

        try {
            const response = await apiClient.get<Product[]>('/products');

            set({
                products: response.data,
                requestState: { status: 'success' },
            });
        } catch (error) {
            let message = 'Неизвестная ошибка';

            if (axios.isAxiosError(error)) {
                message = error.message;
            }

            set({
                requestState: {
                    status: 'error',
                    message,
                },
            });
        }
    },
}));
