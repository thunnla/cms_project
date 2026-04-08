import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
type AuthState = {
    isAuthenticated: boolean;
    accessToken: string | null;
    refreshToken: string | null;
    user: any;
    login: (accessToken: string, refreshToken: string, user: any) => void;
    logout: () => void;
    refreshTokens: (accessToken: string, refreshToken: string) => void;
}

const authStore = create(persist(set => ({
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
    user: null,
    login: (accessToken: string, refreshToken: string, user: any) => set({
        isAuthenticated: true,
        accessToken,
        refreshToken,
        user
    }),
    logout: () => set({
        isAuthenticated: false,
        accessToken: null,
        refreshToken: null,
        user: null
    }),
    refreshTokens: (accessToken: string, refreshToken: string) => set({
        accessToken,
        refreshToken
    })
}),
{
    name: 'auth-storage',
    storage: createJSONStorage(() => localStorage)
}));

export default authStore;