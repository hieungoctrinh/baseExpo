import { create } from 'zustand';

interface NotificationData {
    title: string;
    body: string;
    url: string;
}

interface NotificationState {
    pendingUrl: string | null;
    showToast: boolean;
    toastData: NotificationData | null;
    setPendingUrl: (url: string | null) => void;
    clearPendingUrl: () => void;
    setToastData: (data: NotificationData | null) => void;
    showNotificationToast: (data: NotificationData) => void;
    hideNotificationToast: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
    pendingUrl: null,
    showToast: false,
    toastData: null,
    setPendingUrl: (url) => set({ pendingUrl: url }),
    clearPendingUrl: () => set({ pendingUrl: null }),
    setToastData: (data) => set({ toastData: data }),
    showNotificationToast: (data) => set({ showToast: true, toastData: data }),
    hideNotificationToast: () => set({ showToast: false, toastData: null }),
}));