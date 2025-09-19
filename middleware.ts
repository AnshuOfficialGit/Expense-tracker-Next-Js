import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/mvc/config/database";
import User from "@/mvc/models/user";
const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";
export async function middleware(req: NextRequest) {
    const token = req.headers.get("authorization")?.replace("Bearer ", "");
    if (!token) {
        return NextResponse.json({ status: 401, message: "No token provided!" }, { status: 401 });
    }
    try {
        const decoded: any = jwt.verify(token, JWT_SECRET);
        await connectDB();
        const user = await User.findById(decoded.id);
        if (!user || user.token !== token) {
            return NextResponse.json({ status: 401, message: "Invalid token!" }, { status: 401 });
        }
        return NextResponse.next();
    } catch (error) {
        return NextResponse.json({ status: 401, message: "Token expired or invalid!" }, { status: 401 });
    }
}
export const config = {
    matcher: [
        // "/dashboard/:path*",
        "/categories/:path*",
        "/expenses/:path*",
        "/reports/:path*",
        "/settings/:path*",
        "/users/:path*",
        "/api/users/:path*"
    ],
};
