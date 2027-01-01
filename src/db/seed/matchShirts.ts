import type { KitType } from "@/config/types";
import kitTexts from "@/i18n/locales/kits.en.json";
import type { EraSeed, KitCompetitionSeed, KitSeed } from "./types";

/** One curated match-worn design that the season generators don't cover. */
export interface MatchShirt {
  /** Era id without the team prefix: "2004-05", "1989-1992" or "1984". */
  era: string;
  type: KitType;
  /** Null when the maker is unknown. */
  manufacturerId: string | null;
  /** Id suffix for specials and for a second shirt of the same type. */
  variant?: string;
  competitions?: string[];
}

const TEXTS: Record<string, { name?: string; note?: string }> = kitTexts;

/** "1984" → "1984", "1989-1992" → "1989–92", "1994-95" → "1994/95". */
const parseEra = (era: string) => {
  const [first = "", second] = era.split("-");
  const startYear = Number(first);
  if (second === undefined) return { startYear, endYear: null, label: first };
  return second.length === 2
    ? { startYear, endYear: startYear + 1, label: `${first}/${second}` }
    : {
        startYear,
        endYear: Number(second),
        label: `${first}–${second.slice(2)}`,
      };
};

/**
 * Expands curated shirts into seed rows, creating the eras the generated
 * seasons don't already provide. Ids are stable — collections point at them.
 */
export const buildMatchShirtSeeds = (
  teamId: string,
  shirts: MatchShirt[],
  generatedEras: EraSeed[],
) => {
  const knownEras = new Set(generatedEras.map((era) => era.id));
  const eras: EraSeed[] = [];
  const kits: KitSeed[] = [];
  const kitCompetitions: KitCompetitionSeed[] = [];

  for (const shirt of shirts) {
    const eraId = `${teamId}-${shirt.era}`;
    if (!knownEras.has(eraId)) {
      knownEras.add(eraId);
      eras.push({
        id: eraId,
        teamId,
        ...parseEra(shirt.era),
        source: "seed",
      });
    }
    const id = [eraId, shirt.type, shirt.variant].filter(Boolean).join("-");
    kits.push({
      id,
      teamId,
      eraId,
      type: shirt.type,
      manufacturerId: shirt.manufacturerId,
      description: TEXTS[id]?.note ?? null,
      source: "seed",
    });
    for (const competitionId of shirt.competitions ?? [])
      kitCompetitions.push({ kitId: id, competitionId });
  }

  return { eras, kits, kitCompetitions };
};
