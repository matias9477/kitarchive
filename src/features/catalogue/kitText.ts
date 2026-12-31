import type { TFunction } from "i18next";
import type { Kit } from "./types";

/**
 * Localized texts for seeded shirts, keyed by kit id in
 * i18n/locales/kits.*.json. User-created kits have none.
 */

/** Short name telling apart shirts of one type in a season, or null. */
export const kitName = (t: TFunction, kitId: string): string | null =>
  t(`kits.${kitId}.name`, { defaultValue: "" }) || null;

/** What makes the shirt recognisable; falls back to the stored description. */
export const kitNote = (
  t: TFunction,
  kit: Pick<Kit, "id" | "description">,
): string | null =>
  t(`kits.${kit.id}.note`, { defaultValue: "" }) || kit.description;
