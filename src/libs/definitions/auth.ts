import { z } from 'zod'

export const LoginFormSchema = z.object({
  username: z
    .string()
    .min(2, { message: 'EL nombre de usuario debe contener mínimo 2 caracteres.' })
    .trim(),
  email: z.string().email({ message: 'Por favor, ingrese un correo electronico valido' }).trim(),
});

export type FormState =
  | {
      errors?: {
        username?: string[]
        email?: string[]
      }
      message?: string
    }
  | undefined