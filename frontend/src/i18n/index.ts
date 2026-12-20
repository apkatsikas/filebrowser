import type { App } from "vue";
import messages from "./en.json";

type Params = Record<string, unknown> | unknown[];

/**
 * Looks up a dotted key (e.g. "buttons.delete") in en.json and fills in
 * {name} / {0} placeholders from params. Unknown keys render as the key
 * itself and unknown placeholders are left as-is, matching vue-i18n.
 */
export function t(key: string, params?: Params): string {
  let value: unknown = messages;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") return key;
    value = (value as Record<string, unknown>)[part];
  }
  if (typeof value !== "string") return key;
  if (!params) return value;

  return value.replace(/\{(\w+)\}/g, (match, name: string) => {
    const param = (params as Record<string, unknown>)[name];
    return param === undefined || param === null ? match : String(param);
  });
}

// Same shape as vue-i18n's composable, so components keep
// `const { t } = useI18n();`.
export function useI18n(_options?: unknown) {
  return { t };
}

// Exposes `$t` to templates and Options API components.
const i18n = {
  install(app: App) {
    app.config.globalProperties.$t = t;
  },
};

declare module "vue" {
  interface ComponentCustomProperties {
    $t: typeof t;
  }
}

export default i18n;
