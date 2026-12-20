import { describe, expect, it } from "vitest";
import { t, useI18n } from "@/i18n";

describe("t", () => {
  it("resolves a nested key from en.json", () => {
    expect(t("buttons.delete")).toBe("Delete");
  });

  it("fills named placeholders", () => {
    expect(t("login.passwordTooShort", { min: 12 })).toBe(
      "Password must be at least 12 characters"
    );
  });

  it("stringifies numeric params, including 0", () => {
    expect(t("files.showingRows", { count: 0 })).toBe("Showing 0 row(s)");
  });

  it("leaves placeholders without a matching param untouched", () => {
    expect(t("login.passwordTooShort", {})).toBe(
      "Password must be at least {min} characters"
    );
  });

  it("returns the key for unknown or non-leaf keys", () => {
    expect(t("buttons.doesNotExist")).toBe("buttons.doesNotExist");
    expect(t("buttons")).toBe("buttons");
    expect(t("buttons.delete.deeper")).toBe("buttons.delete.deeper");
  });
});

describe("useI18n", () => {
  it("returns the same t", () => {
    expect(useI18n().t).toBe(t);
  });
});
