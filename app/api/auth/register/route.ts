import connectDB from "@/mvc/config/database";
import User from "@/mvc/models/user";
import UserDetails from "@/mvc/models/user.details";
import { registerSchema} from "@/mvc/validations/register";
import { NextResponse } from "next/server"
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = registerSchema.safeParse(body);
        if (!parsed.success) {
            const firstError = parsed.error.errors[0];
            return NextResponse.json(
                {
                    status: 400,
                    message: firstError.message,
                },
                { status: 400 }
            );
        }
        await connectDB();
        const existingUser = await User.findOne({ email: parsed.data.email });
        if (existingUser) {
            return NextResponse.json(
                { status: 400, message: "Email already registered!" },
                { status: 400 }
            );
        }
        
        const user = await User.create({
            name: parsed.data.name,
            email: parsed.data.email,
            password: parsed.data.password,
        });
        await UserDetails.create({
            user_id: user._id,
            mobile: parsed.data.mobile,
        });
        return NextResponse.json(
            { status: 201, message: "User registered successfully!" },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { status: 500, message: "Something went wrong!", error: error.message },
            { status: 500 }
        );
    }
}
