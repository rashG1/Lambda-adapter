import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(1, "Name must be at least 5 characters"),
  email: z.email("Invalid email format"),
  role: z.enum(["Teacher", "Student","Admin"]),
  courses: z.array(z.string()).optional(),
  teaches: z.array(z.string()).optional(),
});

export const updateUserSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.email().optional(),
  role: z.enum(["Teacher", "Student"]).optional(),
  courses: z.array(z.string()).optional(),
  teaches: z.array(z.string()).optional(),
});

export const userIdParamSchema = z.object({
  userId: z.string()
});


export const userRoleParamSchema=z.object({
  role:z.enum(["Teacher", "Student","Admin"]),
});