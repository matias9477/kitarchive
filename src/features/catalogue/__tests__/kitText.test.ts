import i18n from "@/i18n";
import { kitName, kitNote } from "../kitText";

jest.mock("expo-localization", () => ({
  getLocales: () => [{ languageCode: "en" }],
}));

const seeded = {
  id: "boca-juniors-2004-05-special-diagonal-1907",
  description: "stored",
};

describe("kit texts", () => {
  it("follow the app language", async () => {
    await i18n.changeLanguage("en");
    expect(kitName(i18n.t, seeded.id)).toBe("1907 diagonal band");
    await i18n.changeLanguage("es");
    expect(kitName(i18n.t, seeded.id)).toBe("Banda diagonal 1907");
    expect(kitNote(i18n.t, seeded)).toContain("Racing e Independiente");
  });

  it("fall back for user-created kits", () => {
    expect(kitName(i18n.t, "user-1")).toBeNull();
    expect(kitNote(i18n.t, { id: "user-1", description: "Mine" })).toBe("Mine");
    expect(kitNote(i18n.t, { id: "user-1", description: null })).toBeNull();
  });
});
