export interface User {
    id?: number;
    name: string;
    email: string;
    password?: string;
    is_active?: boolean;
    age: number;
    created_at?: string;
    updated_at?: string;
}
