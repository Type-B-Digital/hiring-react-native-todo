import { z } from "zod";

export const emailSchema = z.string().email({ message: "Invalid email address" });

export const userNameSchema = z.string().min(5, { message: "User Name must be at least 5 characters" });

export const passwordSchema = z
  .string()
  .min(8, { message: "Password must be at least 8 characters" })
  .regex(/[A-Za-z]/, { message: "Password must contain at least one letter" });

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = loginSchema.extend({
  confirmPassword: z.string(),
  userName: userNameSchema,
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const forgotSchema = z.object({
  email: emailSchema,
});