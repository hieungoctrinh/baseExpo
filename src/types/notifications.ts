export interface OneSignalRequest {
    device_id: string;
    platform: string;
}

export interface OneSignalResponse {
    success: boolean;
    message: string;
    data?: any;
}