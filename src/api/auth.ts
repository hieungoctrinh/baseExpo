import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../config/api';
import { useAuthStore } from '../store/auth';
import { ApiResponse } from '../types';
import { LoginRequest, LoginResponse } from '../types/auth';


// API functions
const authApi = {
    login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
        const response = await apiClient.post('/api/admin/login', data);
        return response.data;
    },

    logout: async (playerId?: string): Promise<ApiResponse<null>> => {
        const response = await apiClient.delete(`/api/admin/onesignal/${playerId}`);
        return response.data;
    },

    refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
        const response = await apiClient.post('/auth/refresh');
        return response.data;
    },
};

// React Query hooks
export const useLogin = () => {
    return useMutation({
        mutationFn: authApi.login,
        onSuccess: (data: any) => {
            console.log('Login successful:', data);

            if (data && data.accessToken) {
                const { login } = useAuthStore.getState();

                login(data.accessToken);
            }
        },
        onError: error => {
            console.error('Login failed:', error);
        },
    });
};

export const useLogout = () => {
    return useMutation({
        mutationFn: (playerId?: string) => authApi.logout(playerId),
        onSuccess: () => {
            console.log('Logout API successful');
            // Clear auth store
            const { logout } = useAuthStore.getState();
            logout();
        },
    });
};

