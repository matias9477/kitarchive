import kitsEn from "@/i18n/locales/kits.en.json";
import kitsEs from "@/i18n/locales/kits.es.json";
import {
  addonSeeds,
  competitionSeeds,
  countrySeeds,
  manufacturerSeeds,
  playerSeeds,
  teamSeeds,
} from "../core";
import { bocaEraSeeds, bocaKitCompetitionSeeds, bocaKitSeeds } from "../boca";
import {
  argentinaEraSeeds,
  argentinaKitCompetitionSeeds,
  argentinaKitSeeds,
} from "../argentina";
import { nationEraSeeds, nationKitSeeds } from "../nations";
import { worldCountrySeeds, worldNationTeamSeeds } from "../world";
import { clubEraSeeds, clubKitSeeds, clubTeamSeeds } from "../clubs";

const countries = [...countrySeeds, ...worldCountrySeeds];
const allTeams = [...teamSeeds, ...worldNationTeamSeeds, ...clubTeamSeeds];
const eras = [
  ...bocaEraSeeds,
  ...argentinaEraSeeds,
  ...nationEraSeeds,
  ...clubEraSeeds,
];
const kits = [
  ...bocaKitSeeds,
  ...argentinaKitSeeds,
  ...nationKitSeeds,
  ...clubKitSeeds,
];
const kitCompetitions = [
  ...bocaKitCompetitionSeeds,
  ...argentinaKitCompetitionSeeds,
];

const ids = (rows: { id: string }[]) => rows.map((r) => r.id);

describe("catalogue seed integrity", () => {
  it("has unique ids within every entity", () => {
    for (const rows of [
      countries,
      manufacturerSeeds,
      competitionSeeds,
      addonSeeds,
      playerSeeds,
      allTeams,
      eras,
      kits,
    ]) {
      const list = ids(rows);
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it("teams reference existing countries", () => {
    const countryIds = new Set(ids(countries));
    for (const team of allTeams) expect(countryIds).toContain(team.countryId);
  });

  it("eras reference existing teams", () => {
    const teamIds = new Set(ids(allTeams));
    for (const era of eras) expect(teamIds).toContain(era.teamId);
  });

  it("kits reference existing teams, eras and manufacturers", () => {
    const teamIds = new Set(ids(allTeams));
    const eraIds = new Set(ids(eras));
    const manufacturerIds = new Set(ids(manufacturerSeeds));
    for (const kit of kits) {
      expect(teamIds).toContain(kit.teamId);
      expect(eraIds).toContain(kit.eraId);
      if (kit.manufacturerId)
        expect(manufacturerIds).toContain(kit.manufacturerId);
    }
  });

  it("kits belong to their era's team", () => {
    const eraTeamById = new Map(eras.map((era) => [era.id, era.teamId]));
    for (const kit of kits) expect(eraTeamById.get(kit.eraId)).toBe(kit.teamId);
  });

  it("kit-competition links reference existing kits and competitions", () => {
    const kitIds = new Set(ids(kits));
    const competitionIds = new Set(ids(competitionSeeds));
    for (const link of kitCompetitions) {
      expect(kitIds).toContain(link.kitId);
      expect(competitionIds).toContain(link.competitionId);
    }
  });

  it("addons reference existing competitions", () => {
    const competitionIds = new Set(ids(competitionSeeds));
    for (const addon of addonSeeds) {
      if (addon.competitionId)
        expect(competitionIds).toContain(addon.competitionId);
    }
  });

  it("covers the primary collections deeply", () => {
    expect(
      kits.filter((k) => k.teamId === "boca-juniors").length,
    ).toBeGreaterThanOrEqual(130);
    expect(
      kits.filter((k) => k.teamId === "argentina").length,
    ).toBeGreaterThanOrEqual(93);
  });

  it("kit texts exist in both languages and belong to a seeded kit", () => {
    const kitIds = new Set(ids(kits));
    const fields = (texts: Record<string, object>) =>
      Object.entries(texts).map(([id, text]) => [id, Object.keys(text)]);
    expect(fields(kitsEs)).toEqual(fields(kitsEn));
    for (const id of Object.keys(kitsEn)) expect(kitIds).toContain(id);
  });

  it("shirts of one type in a season have distinct names", () => {
    for (const texts of [kitsEn, kitsEs]) {
      const names: Record<string, { name?: string; note?: string }> = texts;
      const labels = kits.map((k) =>
        [k.eraId, k.type, names[k.id]?.name].join("|"),
      );
      expect(new Set(labels).size).toBe(labels.length);
    }
  });

  it("season seeds extend to the current year (next season available)", () => {
    const year = new Date().getFullYear();
    expect(bocaEraSeeds.some((era) => era.startYear === year)).toBe(true);
    expect(argentinaEraSeeds.some((era) => (era.endYear ?? 0) >= year)).toBe(
      true,
    );
    // Nations run on even-year cycles, so the latest start is at most 1 back.
    const latestNationStart = Math.max(
      ...nationEraSeeds.map((era) => era.startYear),
    );
    expect(latestNationStart).toBeGreaterThanOrEqual(year - 1);
  });

  it("every widget picker team exists in the seed", () => {
    // Keep in sync with the teamId enum values in app.json (expo-widgets).
    const appJson = require("../../../../app.json");
    const plugins: unknown[][] = appJson.expo.plugins;
    const widgets = plugins.find(
      (p): p is [string, { widgets: unknown[] }] =>
        Array.isArray(p) && p[0] === "expo-widgets",
    );
    expect(widgets).toBeDefined();
    if (!widgets) return;
    const config = (
      widgets[1] as {
        widgets: {
          ios: {
            configuration: {
              parameters: { teamId: { values: { value: string }[] } };
            };
          };
        }[];
      }
    ).widgets[0];
    expect(config).toBeDefined();
    if (!config) return;
    // Enum values must be Swift identifiers, so they are seed team IDs with
    // '-' replaced by '_' (decoded the same way in KitsWidget.tsx).
    const teamIds = new Set(ids(teamSeeds).map((id) => id.replace(/-/g, "_")));
    for (const { value } of config.ios.configuration.parameters.teamId.values) {
      expect(value).toMatch(/^[A-Za-z_][A-Za-z0-9_]*$/);
      expect(teamIds).toContain(value);
    }
  });
});
