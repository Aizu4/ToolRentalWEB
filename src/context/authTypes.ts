export type UserRole = 'ADMIN' | 'CUSTOMER' | 'SUSPENDED';

export interface User {
    username: string
    role: UserRole
}
