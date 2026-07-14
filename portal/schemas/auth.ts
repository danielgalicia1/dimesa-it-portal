import { z } from "zod"

export const authSchema = z.object({
  email: z.email("Ingresa un correo electrónico válido."),
  password: z
    .string()
    .min(10, "La contraseña debe tener al menos 10 caracteres.")
    .regex(/[a-z]/, "La contraseña debe incluir al menos una letra minúscula.")
    .regex(/[A-Z]/, "La contraseña debe incluir al menos una letra mayúscula.")
    .regex(/[0-9]/, "La contraseña debe incluir al menos un número."),
  displayName: z.string().trim().max(120).optional(),
  intent: z.enum(["sign-in", "sign-up"]),
})

export type AuthInput = z.infer<typeof authSchema>
