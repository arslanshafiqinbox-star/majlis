import { NextResponse } from "next/server";
import { getAdminFromCookies } from "@/lib/auth";
import { getNewsletterEmailsCollection } from "@/lib/mongodb";

export async function GET() {
  try {
    const admin = await getAdminFromCookies();
    if (!admin) {
      return NextResponse.json(
        { ok: false, message: "Admin sign in required." },
        { status: 401 }
      );
    }

    const collection = await getNewsletterEmailsCollection();
    const docs = await collection.find({}).sort({ created_at: -1 }).toArray();

    return NextResponse.json({
      ok: true,
      subscribers: docs.map((doc) => ({
        id: String(doc._id),
        email: doc.email,
        subscribedAt: doc.created_at.toISOString(),
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load subscribers.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
