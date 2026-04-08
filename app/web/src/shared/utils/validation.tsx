import zod from 'zod'

export const emailSchema = zod.string().email({ message: 'Invalid email address' })
export const passwordSchema = zod.string().min(6, { message: 'Password must be at least 6 characters' })
export const phoneSchema = zod.string().regex(/^\d{10}$/, { message: 'Phone number must be 10 digits' })
export const confirmPasswordSchema = zod.string().min(6, { message: 'Confirm Password must be at least 6 characters' })
export const usernameSchema = zod.string().min(3, { message: 'Username must be at least 3 characters' })