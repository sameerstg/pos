import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token
        const isAuth = !!token
        const isAuthPage = req.nextUrl.pathname.startsWith("/auth")

        if (isAuthPage) {
            if (isAuth) {
                return NextResponse.redirect(new URL("/", req.url))
            }
            return null
        }

        if (!isAuth) {
            return NextResponse.redirect(new URL("/auth/login", req.url))
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
)

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|auth/login).*)"],
}
