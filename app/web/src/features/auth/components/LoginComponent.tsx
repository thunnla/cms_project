import Input from '../../../shared/components/ui/Input'
import { useForm } from 'react-hook-form'
import { loginValidation } from '../../../shared/lib/authValidation';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../../../shared/components/ui/Button';
import useLogin from '../hooks/useLogin';
import type { LoginForm } from '../../../shared/type/authType';
import Notification from '../../../shared/components/messages/Notification';

function LoginComponent() {
    const { handleSubmit, register, formState: { errors } } = useForm<LoginForm>({
        resolver: zodResolver(loginValidation)
    });
    const { login, error, loading, resetError } = useLogin();
    const handleLogin = (data: LoginForm) => {
        login(data);
    }
  return (
    <div className="flex items-center flex-col gap-3 justify-center h-screen">
        <h1 className="text-2xl font-bold">Login Page</h1>
        <form className='flex flex-col gap-3 w-full sm:w-1/3' onSubmit={handleSubmit(handleLogin)}>
            <Input 
                {...register('email')}
                placeholder='Please enter your email...'
                errorText={errors.email?.message as string || ''}
            />
            <Input 
                {...register('password')}
                type='password'
                placeholder='Please enter your password...'
                errorText={errors.password?.message as string || ''}
            />
            <Button 
                type='submit'
                title='Login'
                disabled={!!errors.email || !!errors.password}
                loading={loading}
                onClick={() => {}}
            >
                Login
            </Button>
        </form>
        {error && <Notification onClose={resetError} delay={1000} type="error" message={error.message} />}
    </div>
  )
}

export default LoginComponent