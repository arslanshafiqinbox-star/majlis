import { NextResponse } from "next/server";
import { getContactMessagesCollection } from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Enter your name." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }
    if (message.length < 8) {
      return NextResponse.json(
        { ok: false, message: "Write a short message." },
        { status: 400 }
      );
    }

    const collection = await getContactMessagesCollection();
    await collection.insertOne({
      name,
      email,
      message,
      created_at: new Date(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const text =
      error instanceof Error ? error.message : "Could not send your message.";
    return NextResponse.json({ ok: false, message: text }, { status: 500 });
  }
}
