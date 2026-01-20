export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    email: string;
    accessToken: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}