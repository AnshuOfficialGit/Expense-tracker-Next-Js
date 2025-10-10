import { NextResponse, NextRequest } from "next/server";
export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const publicPaths = ["/login", "/register"];
    const publicApiPaths = ["/api/auth/login", "/api/auth/register"];
    const token = request.cookies.get("token")?.value;
    if (publicPaths.includes(path) || publicApiPaths.includes(path)) {
        if ((path === "/login" || path === "/register") && token) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
        return NextResponse.next();
    }
    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
}
export const config = {
    matcher: [
        "/((?!login|register|_next|favicon.ico).*)",
        "/api/:path*",
    ],
};
