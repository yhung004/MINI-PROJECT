export interface UsersInterface {
        id: number;
        name: string;
        email: string;
        number:string;
        password: string;
        role?: 'user' | 'admin';
        // Add more fields if needed (e.g., role: 'user' | 'admin')
      
      
}
