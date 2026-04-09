import Input from '../../../shared/components/ui/Input'
import { useForm } from 'react-hook-form'
import { loginValidation } from '../../../shared/lib/authValidation';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../../../shared/components/ui/Button';
import useLogin from '../hooks/useLogin';
import type { LoginForm } from '../../../shared/type/authType';
import Notification from '../../../shared/components/messages/Notification';
import Surface from '../../../shared/components/ui/Surface';
import useThemeStore from '../../../shared/hooks/useTheme';

function LoginComponent() {
    const { handleSubmit, register, formState: { errors } } = useForm<LoginForm>({
        resolver: zodResolver(loginValidation)
    });
    const { login, error, loading, resetError } = useLogin();
    const theme = useThemeStore((state) => state.theme);
    const setTheme = useThemeStore((state) => state.setTheme);
    const handleLogin = (data: LoginForm) => {
        login(data);
    }
  return (
    <div className={`relative min-h-screen overflow-hidden ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
        <div className={`absolute inset-0 ${theme === 'dark'
            ? 'bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_45%,#111827_100%)]'
            : 'bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_26%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_24%),linear-gradient(135deg,#f8fafc_0%,#e2e8f0_46%,#cbd5e1_100%)]'
        }`} />
        <div className={`absolute inset-0 opacity-40 ${theme === 'dark'
            ? 'bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(rgba(71,85,105,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(71,85,105,0.08)_1px,transparent_1px)]'
        } bg-size-[32px_32px]`} />

        <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
            <Surface className={`w-full max-w-md p-6 sm:p-8 ${theme === 'dark' ? 'bg-white/5' : 'bg-white/90'}`}>
                <div className="mb-8 space-y-2 text-center">
                    <p className={`text-sm font-medium uppercase tracking-[0.3em] ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-700'}`}>
                        Sign in
                    </p>
                    <h2 className={`text-3xl font-semibold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>
                        Login Page
                    </h2>
                    <p className={`text-sm leading-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        Use your account email and password to access the dashboard.
                    </p>
                </div>

                <div className={`mb-6 rounded-2xl border p-3 ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                Theme
                            </p>
                            <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                                Choose the appearance you want to use.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant={theme === 'light' ? 'contained' : 'outlined'}
                                className="h-10 rounded-full px-4"
                                onClick={() => setTheme('light')}
                                title="Switch to light theme"
                            >
                                Light
                            </Button>
                            <Button
                                type="button"
                                variant={theme === 'dark' ? 'contained' : 'outlined'}
                                className="h-10 rounded-full px-4"
                                onClick={() => setTheme('dark')}
                                title="Switch to dark theme"
                            >
                                Dark
                            </Button>
                        </div>
                    </div>
                </div>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleLogin)}>
                    <div className="space-y-2">
                        <label className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`} htmlFor="email">
                            Email address
                        </label>
                        <Input 
                            {...register('email')}
                            id="email"
                            autoComplete="email"
                            placeholder='Please enter your email...'
                            errorText={errors.email?.message as string || ''}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`} htmlFor="password">
                            Password
                        </label>
                        <Input 
                            {...register('password')}
                            id="password"
                            type='password'
                            autoComplete="current-password"
                            placeholder='Please enter your password...'
                            errorText={errors.password?.message as string || ''}
                        />
                    </div>

                    <Button 
                        type='submit'
                        title='Login'
                        disabled={!!errors.email || !!errors.password}
                        loading={loading}
                        onClick={() => {}}
                        className="mt-2 w-full rounded-2xl py-3.5 text-base font-semibold"
                    >
                        Login
                    </Button>
                </form>
            </Surface>
        </div>
        {error && <Notification onClose={resetError} delay={1000} type="error" message={error.message} />}
    </div>
  )
}

export default LoginComponent