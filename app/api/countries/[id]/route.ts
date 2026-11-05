import { NextResponse } from "next/server";
import { getAdminFromCookies } from "@/lib/auth";
import {
  findCountry,
  isDuplicateCountry,
  parseCountryName,
  toPublicCountry,
} from "@/lib/countries";
import { getCountriesCollection } from "@/lib/mongodb";

type RouteContext = { params: Promise<{ id: string }> };

async function requireAdmin() {
  const admin = await getAdminFromCookies();
  if (!admin) {
    return NextResponse.json(
      { ok: false, message: "Admin sign in required." },
      { status: 401 }
    );
  }
  return null;
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const doc = await findCountry(id);
    if (!doc) {
      return NextResponse.json(
        { ok: false, message: "Country not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, country: toPublicCountry(doc) });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load the country.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const denied = await requireAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    const existing = await findCountry(id);
    if (!existing) {
      return NextResponse.json(
        { ok: false, message: "Country not found." },
        { status: 404 }
      );
    }

    const name = parseCountryName(
      (await request.json()) as Record<string, unknown>
    );
    const collection = await getCountriesCollection();
    const updated = await collection.findOneAndUpdate(
      { _id: existing._id },
      {
        $set: {
          name,
          name_lower: name.toLowerCase(),
          updated_at: new Date(),
        },
      },
      { returnDocument: "after" }
    );

    if (!updated) {
      return NextResponse.json(
        { ok: false, message: "Country not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, country: toPublicCountry(updated) });
  } catch (error) {
    if (isDuplicateCountry(error)) {
      return NextResponse.json(
        { ok: false, message: "That country is already listed." },
        { status: 409 }
      );
    }
    const message =
      error instanceof Error ? error.message : "Could not update the country.";
    const status = message === "Enter a country name." ? 400 : 500;
    return NextResponse.json({ ok: false, message }, { status });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const denied = await requireAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    const existing = await findCountry(id);
    if (!existing) {
      return NextResponse.json(
        { ok: false, message: "Country not found." },
        { status: 404 }
      );
    }

    const collection = await getCountriesCollection();
    await collection.deleteOne({ _id: existing._id });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not delete the country.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
