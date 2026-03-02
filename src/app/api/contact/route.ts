import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string;
};

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limiter = rateLimit(`contact:${ip}`, 8, 60_000);

  if (!limiter.allowed) {
    return NextResponse.json(
      { message: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  const body = (await request.json()) as Body;

  if (body.website) {
    return NextResponse.json({ message: "Blocked." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !phone || !message) {
    return NextResponse.json(
      { message: "Name, email, phone and message are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Invalid email format." }, { status: 400 });
  }

  if (message.length < 20) {
    return NextResponse.json(
      { message: "Please provide a little more project detail." },
      { status: 400 },
    );
  }

  // Production integration point:
  // Send payload to CRM, email service, or database.
  return NextResponse.json({
    message: "Contact request accepted.",
    lead: {
      name,
      email,
      phone,
      service: body.service ?? "",
      budget: body.budget ?? "",
    },
  });
}
