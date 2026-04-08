import { useMutation } from "@tanstack/react-query"
import { loginAPI } from "../api/authAPI"
import type { LoginForm } from "../../../shared/type/authType"
import { useNavigate } from "react-router-dom"
import authStore from "../stores/authStore";

function useLogin() {
    const navigation = useNavigate();
    const { login } = authStore() as { login: (accessToken: string, refreshToken: string, user: any) => void };
    const mutation = useMutation({
        mutationFn: (loginData: LoginForm) => loginAPI(loginData.email, loginData.password),
        onSuccess: (data) => {
            if(data.errorCode === '00'){
                localStorage.setItem('accessToken', data.data.accessToken);
                localStorage.setItem('refreshToken', data.data.refreshToken);
                localStorage.setItem('user', JSON.stringify(data.data.user));
                login(data.data.accessToken, data.data.refreshToken, data.data.user);
                navigation('/admin', { replace: true });
            }else{
                throw new Error(data.errorMessage || 'Login failed');
            }
        },
        onError: (error) => {
            console.error('Login failed', error);
            throw new Error('Login failed');
        }
    })
  return {
    login: mutation.mutate,
    error: mutation.error,
    loading: mutation.isPending,
    resetError: mutation.reset
  }
}

export default useLogin