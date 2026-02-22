import { z } from "zod";

export const listingInfoSchema = z.object({
    company_phone : z.string().min(1,{message:'Company phone is required'}).max(15,{message:'Please enter valid phone number'}),
    profile_desc : z.string().min(1,{message:'Profile description is required'}).max(500,{message:'Profile description should not exceed 500 characters'}),
})