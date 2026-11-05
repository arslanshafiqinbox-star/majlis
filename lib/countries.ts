import { ObjectId } from "mongodb";
import { getCountriesCollection, type CountryDoc } from "@/lib/mongodb";

export type PublicCountry = {
  id: string;
  name: string;
};

export function toPublicCountry(doc: CountryDoc): PublicCountry {
  return {
    id: String(doc._id),
    name: doc.name,
  };
}

export function parseCountryName(body: Record<string, unknown>) {
  const raw = body.name ?? body.countryName ?? body.country_name;
  if (typeof raw !== "string") {
    throw new Error("Enter a country name.");
  }
  const name = raw.trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 80) {
    throw new Error("Enter a country name.");
  }
  return name;
}

export async function findCountry(id: string) {
  if (!ObjectId.isValid(id)) return null;
  const collection = await getCountriesCollection();
  return collection.findOne({ _id: new ObjectId(id) });
}

export function isDuplicateCountry(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: number }).code === 11000
  );
}
