import { z } from "zod";

export const editProfileSchema = z.object({
  first_name: z
    .string()
    .min(1, { message: "First Name is required" })
    .max(30, { message: "First Name should be less than 30 characters" }),
  last_name: z
    .string()
    .min(1, { message: "Last Name is required" })
    .max(30, { message: "Last Name should be less than 30 characters" }),
  display_name: z
    .string()
    .optional()
    .min(2, { message: "Display Name is atleast of 2 characters" })
    .max(30, { message: "Display Name should be less than 30 characters" }),
  phone: z
    .string()
    .optional()
    .min(10, { message: "Phone Number is atleast of 10 characters" })
    .max(15, { message: "Phone Number should be less than 15 characters" }),
  email: z.string().email({ message: "Invalid Email" }).optional(),
  password: z.string().min(1, { message: "Password is required" }),
  confirm_password: z
    .string()
    .min(1, { message: "Confirm Password is required" })
    .refine((data) => data === this.password, {
      message: "Passwords do not match",
    }),
  subscription: z.boolean(),
});
