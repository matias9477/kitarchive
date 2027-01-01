import { and, eq, inArray } from "drizzle-orm";
import type { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { kits } from "@/db/schema";

interface ManufacturerCorrection {
  /** SEED_VERSION that shipped the fix; applied once when upgrading past it. */
  version: number;
  kitIds: string[];
  from: string;
  to: string;
}

const homeAndAway = (eraIds: string[]) =>
  eraIds.flatMap((id) => [`${id}-home`, `${id}-away`]);

/**
 * Seed rows shipped with a wrong brand. The seeder is insert-only, so fixing
 * the seed file alone never reaches installs that already hold the row.
 */
export const manufacturerCorrections: ManufacturerCorrection[] = [
  {
    version: 4,
    kitIds: homeAndAway([
      "boca-juniors-2020-21",
      "boca-juniors-2021-22",
      "boca-juniors-2022-23",
      "boca-juniors-2023-24",
    ]),
    from: "nike",
    to: "adidas",
  },
  {
    version: 4,
    kitIds: homeAndAway(["argentina-2000-2001"]),
    from: "adidas",
    to: "reebok",
  },
];

/** Only touches seed rows still holding the old value, never user changes. */
export const applyManufacturerCorrections = async <
  T extends Record<string, unknown>,
>(
  db: ExpoSQLiteDatabase<T>,
  storedSeedVersion: number,
): Promise<void> => {
  for (const { version, kitIds, from, to } of manufacturerCorrections) {
    if (storedSeedVersion >= version) continue;
    await db
      .update(kits)
      .set({ manufacturerId: to, updatedAt: new Date() })
      .where(
        and(
          inArray(kits.id, kitIds),
          eq(kits.source, "seed"),
          eq(kits.manufacturerId, from),
        ),
      );
  }
};
