export interface LoggedUser {
    id: number;
    username: string;
    role?: string;
    rol?: number;
    jwt?: string;
    [key: string]: unknown;
}
