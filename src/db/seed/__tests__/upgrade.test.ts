import { and, eq, inArray, sql } from "drizzle-orm";
import { getKitSummariesByEra } from "@/features/catalogue/catalogueService";
import { getDb, initializeDatabase } from "../../client";
import { collectionItems, eras, kits, settings } from "../../schema";
import { applySeed } from "../index";
import { manufacturerCorrections } from "../corrections";
import { bocaMatchShirts } from "../bocaMatchShirts";
import { argentinaMatchShirts } from "../argentinaMatchShirts";

// The real client and seeder on Node's SQLite, behind expo-sqlite's sync API.
jest.mock("expo-sqlite", () => {
  const { DatabaseSync } = jest.requireActual("node:sqlite");
  return {
    openDatabaseSync: () => {
      const db = new DatabaseSync(":memory:");
      return {
        execSync: (source: string) => db.exec(source),
        getFirstSync: (source: string) => db.prepare(source).get(),
        prepareSync: (source: string) => {
          const statement = db.prepare(source);
          return {
            executeSync: (params: never[]) => {
              if (/^\s*(select|pragma)/i.test(source)) {
                const rows = statement.all(...params);
                return { getAllSync: () => rows };
              }
              return statement.run(...params);
            },
            executeForRawResultSync: (params: never[]) => {
              const rows = statement
                .all(...params)
                .map((row: Record<string, unknown>) => Object.values(row));
              return { getAllSync: () => rows, getFirstSync: () => rows[0] };
            },
          };
        },
      };
    },
  };
});
jest.mock("@/lib/images", () => ({ deleteStoredImage: jest.fn() }));
jest.mock("../../imagePaths", () => ({ normalizeImageUris: jest.fn() }));
jest.mock("../dev", () => ({ applyDevSeed: jest.fn() }));

const countKits = async () => (await getDb().select().from(kits)).length;

const brandOf = async (id: string) =>
  (await getDb().select().from(kits).where(eq(kits.id, id)))[0]?.manufacturerId;

describe("upgrading an install that holds the version 3 seed", () => {
  const corrected = "boca-juniors-2021-22-away";
  const owned = "boca-juniors-2020-21-home";
  let freshCount = 0;

  beforeAll(async () => {
    await initializeDatabase();
    freshCount = await countKits();
    const db = getDb();

    // Rewind to version 3: none of the curated shirts, and the old brands.
    const newKits = [
      ...bocaMatchShirts.map((s) => ({ ...s, team: "boca-juniors" })),
      ...argentinaMatchShirts.map((s) => ({ ...s, team: "argentina" })),
    ].map((s) => [s.team, s.era, s.type, s.variant].filter(Boolean).join("-"));
    await db.run(sql`DELETE FROM kit_competitions`);
    await db.delete(kits).where(inArray(kits.id, newKits));
    await db.run(
      sql`DELETE FROM eras WHERE id NOT IN (SELECT era_id FROM kits)`,
    );
    for (const { kitIds, from } of manufacturerCorrections)
      await db
        .update(kits)
        .set({ manufacturerId: from })
        .where(inArray(kits.id, kitIds));

    // A brand the user changed, and a shirt they own.
    await db
      .update(kits)
      .set({ manufacturerId: "puma" })
      .where(eq(kits.id, corrected));
    await db
      .insert(collectionItems)
      .values({ id: "mine", kitId: owned, condition: "good" });
    await db.update(settings).set({ seedVersion: 3 * 10_000 + 2026 });

    expect(await countKits()).toBe(freshCount - 106);
    await applySeed(db);
  });

  it("adds the match shirts", async () => {
    expect(await countKits()).toBe(freshCount);
  });

  it("fixes the wrong brands and keeps the user's own", async () => {
    expect(await brandOf(owned)).toBe("adidas");
    expect(await brandOf("boca-juniors-2023-24-away")).toBe("adidas");
    expect(await brandOf("boca-juniors-2019-20-home")).toBe("nike");
    expect(await brandOf("argentina-2000-2001-away")).toBe("reebok");
    expect(await brandOf("argentina-2000-2001-away-adidas")).toBe("adidas");
    expect(await brandOf(corrected)).toBe("puma");
  });

  it("keeps the collection", async () => {
    const items = await getDb().select().from(collectionItems);
    expect(items.map((i) => [i.id, i.kitId])).toEqual([["mine", owned]]);
  });

  it("does not repeat the brand fix once applied", async () => {
    const db = getDb();
    await db
      .update(kits)
      .set({ manufacturerId: "nike" })
      .where(eq(kits.id, owned));
    await db.update(settings).set({ seedVersion: 4 * 10_000 + 2025 });
    await applySeed(db);
    expect(await brandOf(owned)).toBe("nike");
  });

  it("lists a season's shirts home, away, third, fourth", async () => {
    const summaries = await getKitSummariesByEra("boca-juniors-2020-21");
    expect(summaries.map((s) => s.kit.type)).toEqual([
      "home",
      "away",
      "third",
      "fourth",
    ]);
  });

  it("creates seasons before the generated range", async () => {
    const rows = await getDb()
      .select()
      .from(eras)
      .where(and(eq(eras.teamId, "boca-juniors"), eq(eras.startYear, 1989)));
    expect(rows[0]).toMatchObject({ endYear: 1992, label: "1989–92" });
  });
});
