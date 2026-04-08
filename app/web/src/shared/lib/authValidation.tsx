import zod from 'zod'
import { confirmPasswordSchema, emailSchema, passwordSchema } from '../utils/validation';

export const loginValidation = zod
    .object({
        email: emailSchema,
        password: passwordSchema,
    });
export type LoginValidation = zod.infer<typeof loginValidation>

export const registerValidation = zod
    .object({
        email: emailSchema,
        password: passwordSchema,
        confirmPassword: confirmPasswordSchema,
        username: zod.string().min(3, {
            message: 'Username must be at least 3 characters',
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export type RegisterValidation = zod.infer<typeof registerValidation>;

export const forgotPasswordValidation = zod
    .object({
        email: emailSchema,
    });
export type ForgotPasswordValidation = zod.infer<typeof forgotPasswordValidation>;

export const resetPasswordValidation = zod
    .object({
        password: passwordSchema,
        confirmPassword: confirmPasswordSchema,
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });
export type ResetPasswordValidation = zod.infer<typeof resetPasswordValidation>;