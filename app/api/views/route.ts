import { Redis } from "@upstash/redis";
import { type NextRequest, NextResponse } from "next/server";

// Visit counter, stored in Upstash Redis. Vercel's Upstash integration sets
// KV_REST_API_URL / KV_REST_API_TOKEN; a database made on upstash.com gives
// UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN. Either pair works.
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const KEY = "portfolio:visits";
const VISIT_COOKIE = "counted_visit";
// One visit per browser per 30 minutes, so refreshing doesn't add more.
const VISIT_LENGTH = 30 * 60;

// Called once when a page opens. Counts the visit if it's a new one and
// returns the total.
export async function POST(request: NextRequest) {
  if (!redis) return NextResponse.json({ visits: null });

  try {
    const isNewVisit = !request.cookies.has(VISIT_COOKIE);
    const visits = isNewVisit
      ? await redis.incr(KEY)
      : ((await redis.get<number>(KEY)) ?? 0);

    const response = NextResponse.json({ visits });
    response.cookies.set(VISIT_COOKIE, "1", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: VISIT_LENGTH, // each page view pushes the 30 minutes back
    });
    return response;
  } catch {
    // Database unreachable: hide the counter rather than break the page.
    return NextResponse.json({ visits: null });
  }
}
