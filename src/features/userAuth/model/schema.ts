import { z } from "zod";

export const signInSchema = z.object({
    firstName: z.string().min(5),
    lastName: z.string().min(5),
    phone: z.string().max(6),
    email: z
        .string()
        .email()
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email"),
    password: z.string().min(6),
});

export const signUpSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export type signInSchema = z.infer<typeof signInSchema>;
export type signUpSchema = z.infer<typeof signUpSchema>;
