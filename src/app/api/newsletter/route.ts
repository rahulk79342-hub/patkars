import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

type Body = { email?: string };

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limiter = rateLimit(`newsletter:${ip}`, 10, 60_000);

  if (!limiter.allowed) {
    return NextResponse.json(
      { message: "Too many requests. Try again shortly." },
      { status: 429 },
    );
  }

  const body = (await request.json()) as Body;
  const email = body.email?.trim() ?? "";

  if (!email) {
    return NextResponse.json({ message: "Email is required." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
  }

  // Production integration point:
  // Add email to newsletter service provider.
  return NextResponse.json({ message: "Subscription successful." });
}
