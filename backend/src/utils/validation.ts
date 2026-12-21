import { password } from "bun";
import { email, z } from "zod";

export const singinSchema = z.object({
  email: z.string().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be 8 char long")
    .max(100, "password cannot be more than 100 char"),
});

export const signupSchema = singinSchema.extend({
  username: z.string().trim().min(2).max(1000),
});
