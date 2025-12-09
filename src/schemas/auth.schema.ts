import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(6,"password need at least 6 characters"),
  role: z.enum(["Admin", "Teacher", "Student"]),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6,"password need to be at least 6 digits"),
});
