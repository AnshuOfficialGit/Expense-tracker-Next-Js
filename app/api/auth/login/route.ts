import connectDB from "@/mvc/config/database";
import User from "@/mvc/models/user";
import { NextResponse } from "next/server";
import { loginSchema } from "@/mvc/validations/login";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = loginSchema.safeParse(body);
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
        if (!existingUser) {
            return NextResponse.json(
                { status: 400, message: "Email is not registered with us!" },
                { status: 400 }
            );
        }
        const isMatch = await existingUser.comparePassword(parsed.data.password);
        if (!isMatch) {
            return NextResponse.json(
                { status: 400, message: "Invalid password!" },
                { status: 400 }
            );
        }
        const token = jwt.sign(
            { id: existingUser._id, email: existingUser.email },
            JWT_SECRET,
            { expiresIn: "1d" }
        );
        const response = NextResponse.json(
            {
                status: 201,
                message: "User login successfully!",
                data: {
                    id: existingUser._id,
                    name: existingUser.name,
                    email: existingUser.email,
                },
            },
            { status: 201 }
        );
        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24, // 1 day
        });
        return response;
    } catch (error: any) {
        return NextResponse.json(
            { status: 500, message: "Something went wrong!", error: error.message },
            { status: 500 }
        );
    }
}
