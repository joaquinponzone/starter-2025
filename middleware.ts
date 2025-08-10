import { updateSession } from "@/server/auth";

export async function middleware(request: any) {
  return await updateSession(request);
}

// Configure middleware to only run on protected routes
export const config = {
  matcher: [
    // Only protect the minimal app area
    '/home/:path*',
    // Exclude static files and API routes
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
