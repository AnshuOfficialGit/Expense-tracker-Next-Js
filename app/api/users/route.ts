// app/api/users/me/route.ts (Next.js App Router)
import { NextResponse } from "next/server";
import connectDB from "@/mvc/config/database";
import UserDetails from "@/mvc/models/user.details";
import { registerSchema } from "@/mvc/validations/register";
import User from "@/mvc/models/user";

export async function GET(req: Request) {
    try {
        await connectDB();
        // Get query params
        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "10");
        const skip = (page - 1) * limit;

        const [users, total] = await Promise.all([
            UserDetails.find()
                .populate("user_id", "id name email createdAt status updatedAt")
                .skip(skip)
                .limit(limit)
                .sort({ _id: -1 }),
            UserDetails.countDocuments(),
        ]);
        if (!users || users.length === 0) {
            return NextResponse.json(
                { status: 404, message: "No users found" },
                { status: 404 }
            );
        }
        return NextResponse.json({
            status: 200,
            message: "Users fetched successfully",
            data: users,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        return NextResponse.json(
            { status: 500, message: "Something went wrong", error: error.message },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {

    try {
        const body = await req.json();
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


