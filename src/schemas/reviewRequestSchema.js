import { z } from "zod";

export const reviewRequestSchema = z.object({
    project_name : z.string().min(1,{message : "Project Name is required."}),
    email : z.string().email().min(1,{message: "Email is required."}),
    phone : z.string().min(1,{message: "Mobile Phone is required."}),
})