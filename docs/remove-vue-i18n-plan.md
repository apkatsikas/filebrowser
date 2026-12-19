# Plan: replace vue-i18n with a local English-only helper

## Why

- The frontend only targets English now, so 33 translation files, locale detection and RTL switching are dead weight.
- `vue-i18n` and `@intlify/unplugin-vue-i18n` bring forced major-version migrations, Vite-major coupling and Renovate churn.
- Usage is simple: key lookups plus `{name}` placeholders (no pluralization, no `<i18n-t>`, no number/date formatting), so a ~20-line helper covers it.

## Steps

1. Delete all `frontend/src/i18n/*.json` except `en.json`, and delete `transifex.yml`.
2. Rewrite `frontend/src/i18n/index.ts`:
   - `t(key, params?)` resolves a dotted key in `en.json`, replaces `{name}` placeholders, and falls back to the key itself.
   - `useI18n()` returns `{ t }`, so components keep their existing `const { t } = useI18n()`.
   - A Vue plugin that sets `app.config.globalProperties.$t = t`, so templates keep using `$t(...)` unchanged.
   - Drop `detectLocale`, `setLocale`, `setHtmlLocale`, `isRtl`, `rtlLanguages` and the dayjs locale imports (dayjs defaults to `en`).
3. Point the 26 `import { useI18n } from "vue-i18n"` lines at `@/i18n`.
4. `src/main.ts`: use the new plugin, replace `i18n.global.t` with `t`, and remove the `rtl: isRtl()` toast options.
5. `src/router/index.ts`: replace `i18n.global.t` with `t`.
6. `src/App.vue`: remove the locale watcher and `setHtmlLocale`; set `lang="en"` statically in `index.html` if not already.
7. `src/stores/auth.ts`: remove the `setLocale` calls.
8. Remove the language picker: delete `components/settings/Languages.vue` and its uses in `views/settings/Profile.vue` and `components/settings/UserForm.vue`.
9. `vite.config.ts`: remove `VueI18nPlugin` and the `i18n` manual chunk.
10. `pnpm remove vue-i18n @intlify/unplugin-vue-i18n`, and drop any `@intlify` type references in `tsconfig`/`env.d.ts`.

## Out of scope

- Backend `locale` field on users and settings, the `--locale` CLI flags, and `auth/hook.go` handling. They become inert; removing them is a separate Go change touching ~9 files plus stored user records.
- Inlining English strings at call sites; the key-based `en.json` stays.

## Verification

- `pnpm run typecheck`, `pnpm run lint`, `pnpm test`, `pnpm run build`.
- `grep -rn "vue-i18n\|@intlify" frontend/` returns nothing outside the lockfile history.
- `cd e2e && pnpm run e2e` passes on desktop and mobile (it asserts English UI labels).
- Spot-check in the browser: the strings with placeholders (CSV row count, delete confirmation, disk usage in the sidebar, files-selected info), page titles, and toasts.
