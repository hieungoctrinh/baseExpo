import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../config/api';
import { useAuthStore } from '../store/auth';
import { ApiResponse } from '../types';

interface LoginRequest {
    phone_number: string;
    password: string;
}

interface LoginResponse {
    full_name: string;
    token: string;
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
        const response = await apiClient.post('/user/session', data);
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
        onSuccess: (data) => {
            // Handle successful login
            console.log('Login successful:', data);
            // Store in auth store
            if (data.status && data.data) {
                const { login } = useAuthStore.getState();
                login(data.data.token);
                console.log('Token saved to store:', data.data.token);
            }
        },
        onError: error => {
            // Handle login error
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

