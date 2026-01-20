import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../config/api';
import { ApiResponse } from '../types';
import { OneSignalRequest, OneSignalResponse } from '../types/notifications';

// API functions
const notificationApi = {
    sendOneSignalId: async (data: OneSignalRequest): Promise<ApiResponse<OneSignalResponse>> => {
        console.log('Data:', data);
        const response = await apiClient.post('/api/admin/onesignal', data);
        return response.data;
    },
};

// React Query hooks
export const useSendOneSignalId = () => {
    return useMutation({
        mutationFn: notificationApi.sendOneSignalId,
        onSuccess: (data) => {
            console.log('OneSignal ID sent successfully:', data);
        },
        onError: (error: any) => {
            console.error('Error details:', error.response?.data || error.message);
        },
    });
};