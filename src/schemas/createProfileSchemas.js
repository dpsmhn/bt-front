import { z } from "zod";

export const createProfileSchema1 = z.object({
    businessName : z.string().min(1, 'Business name is required'),
    category : z.string().min(1, 'Category is required'),
    postalCode : z.string().min(1, 'Postal code is required'),
    phoneNumber : z.string().min(1, 'Phone number is required'),
})

export const createProfileSchema2 = z.object({
  businessName: z.string().min(1, "Business name is required"),
  category: z.string().min(1, "Category is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  firstName : z.string().min(1, 'First name is required'),
    lastName : z.string().min(1, 'Last name is required'),
    email : z.string().min(1, 'Email is required').email({message: 'Please enter a valid email'}),
    password : z.string().min(1, 'Password is required'),
    acceptTerms : z.boolean().refine(value => value === true, {message: 'Please accept the terms and conditions'}),
});

export const createProfileSchema3 = z.object({
    website: z.string().min(1, 'Website is required'),
    businessDescription: z.string().min(1, 'Business description is required'),
})