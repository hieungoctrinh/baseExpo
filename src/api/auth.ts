import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../config/api';
import { useAuthStore } from '../store/auth';
import { ApiResponse } from '../types';

interface LoginRequest {
    email: string;
    password: string;
}

interface LoginResponse {
    email: string;
    accessToken: string;
}

interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}


// API functions
const authApi = {
    login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
        // Real API call (uncomment when ready)
        const response = await apiClient.post('/api/admin/login', data);
        return response.data;
    },

    logout: async (): Promise<ApiResponse<null>> => {
        const response = await apiClient.post('/auth/logout');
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
        mutationFn: authApi.logout,
        onSuccess: () => {
            console.log('Logout successful');
            // Clear auth store
            const { logout } = useAuthStore.getState();
            logout();
        },
    });
};

