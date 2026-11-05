import { NextResponse } from "next/server";
import { getAdminFromCookies } from "@/lib/auth";
import {
  isDuplicateCountry,
  parseCountryName,
  toPublicCountry,
} from "@/lib/countries";
import { getCountriesCollection } from "@/lib/mongodb";

export async function GET() {
  try {
    const collection = await getCountriesCollection();
    const docs = await collection.find({}).sort({ name: 1 }).toArray();
    return NextResponse.json({
      ok: true,
      countries: docs.map(toPublicCountry),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load countries.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const admin = await getAdminFromCookies();
    if (!admin) {
      return NextResponse.json(
        { ok: false, message: "Admin sign in required." },
        { status: 401 }
      );
    }

    const name = parseCountryName(
      (await request.json()) as Record<string, unknown>
    );
    const now = new Date();
    const collection = await getCountriesCollection();
    const result = await collection.insertOne({
      name,
      name_lower: name.toLowerCase(),
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json(
      {
        ok: true,
        country: { id: String(result.insertedId), name },
      },
      { status: 201 }
    );
  } catch (error) {
    if (isDuplicateCountry(error)) {
      return NextResponse.json(
        { ok: false, message: "That country is already listed." },
        { status: 409 }
      );
    }
    const message =
      error instanceof Error ? error.message : "Could not add the country.";
    const status = message === "Enter a country name." ? 400 : 500;
    return NextResponse.json({ ok: false, message }, { status });
  }
}
