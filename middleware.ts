// Use Next.js middleware without directly importing auth
import { NextResponse, NextRequest } from "next/server";
import { auth } from "@/auth";

export async function middleware(req: NextRequest) {
  const { nextUrl } = req;
  
  // // Get the auth cookie or token
  // const session = await auth();
  // const isLoggedIn = !!session;


  // // If user is trying to access a protected route but isn't logged in
  // if (!isLoggedIn && (nextUrl.pathname === "/dashboard" || nextUrl.pathname === "/create" || nextUrl.pathname === "/templates" || nextUrl.pathname === "/settings")) {
  //   return NextResponse.redirect(new URL("/login", nextUrl));
  // }

  // // If user is already logged in and tries to access login page
  // if (isLoggedIn && (nextUrl.pathname === "/login" || nextUrl.pathname === "/register")) {
  //   return NextResponse.redirect(new URL("/dashboard", nextUrl));
  // }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}; 