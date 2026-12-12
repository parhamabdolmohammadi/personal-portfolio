import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_COOKIE,
  ACCESS_PARAM,
  accessToken,
  isAccessKey,
} from "@/lib/privateAccess";

// Handles the secret link: ?=<key> (or ?access=<key>) turns private mode on,
// ?=off turns it off. Either way the visitor is sent to the same page without
// that part, so the key doesn't stay in the address bar or history.
export function proxy(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  // "?=private" is a parameter with an empty name.
  const key = params.get(ACCESS_PARAM) ?? params.get("");
  if (key === null) return;

  const cleanUrl = request.nextUrl.clone();
  cleanUrl.searchParams.delete(ACCESS_PARAM);
  cleanUrl.searchParams.delete("");
  const response = NextResponse.redirect(cleanUrl);

  if (isAccessKey(key)) {
    response.cookies.set(ACCESS_COOKIE, accessToken(key), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  } else {
    // "off" or a wrong key: leave private mode.
    response.cookies.delete(ACCESS_COOKIE);
  }
  return response;
}

export const config = {
  // Pages only: skip Next.js build files, the API and files with extensions.
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
