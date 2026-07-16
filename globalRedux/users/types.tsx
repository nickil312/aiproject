// Соответствует models.User из бэкенда (internal/models/user.go)
export interface User {
    id: string;
    email: string;
    username: string;
    full_name: string;
    avatar_full: string;
    avatar_thumb: string;
    role_id: string;
    role: string; // "admin" | "support" | "user"
    created_at: string;
    updated_at: string;
}

// Ответ /api/register и /api/login
export interface AuthResponse {
    token: string;
    user: User;
}

export interface RegisterPayload {
    email: string;
    username: string;
    password: string;
    full_name?: string;
}

export interface LoginPayload {
    login: string; // email или username
    password: string;
}

// Для PUT /api/profile/{id} - multipart/form-data, все поля опциональны
export interface UpdateProfilePayload {
    id: string;
    full_name?: string;
    username?: string;
    avatar?: File;
}

// Формат ошибок с бэкенда: {"error": "текст"}
export interface ApiErrorResponse {
    error: string;
}