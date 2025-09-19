import { z } from "zod";
export const registerSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    mobile: z
        .string()
        .regex(/^[0-9]{10}$/, "Mobile must be exactly 10 digits"),
});
export type RegisterFormSchema = z.infer<typeof registerSchema>;
