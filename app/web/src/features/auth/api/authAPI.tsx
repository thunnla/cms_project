import { callPublicAPI } from "../../../shared/services/call-api";

export async function loginAPI(username: string, password: string){
    try{
        const results = await callPublicAPI({
            url: '/api/login',
            method: 'POST',
            body: { username, password }
        });
        return results;
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

export async function refreshTokenAPI(refreshToken: string){
    try {
        const results = await callPublicAPI({
            url: '/api/refresh',
            method: 'POST',
            body: { refreshToken }
        });
        return results;
    } catch (error) {
        console.error('Refresh token error:', error);
        throw error;
    }
}

export async function logoutAPI(){
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
}