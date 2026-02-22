import { z } from "zod";

export const requestProSchema = z.object({
    name : z.string().min(1, "Name is required"),
    email : z.string().min(1, "Email is required").email({message: "Invalid email"}),
    address : z.string().min(1, "Address is required"),
    phone : z.string().min(1, "Phone is required"),
})