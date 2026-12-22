# Dependency decisions

Dependencies we've reviewed and decided to keep or remove. Remove an entry once its removal lands; dependencies not listed here haven't been reviewed yet.

## Keep

- `pinia` (frontend): Vue's official state store, maintained by the Vue core team; it backs all of `src/stores/`.
- `github.com/maruel/natural` (Go): tiny and stdlib-only; it gives natural name sorting in listings. Watch its `go` directive on bumps.
- `golang.org/x/crypto` - used for password hashing with bcrypt

## Remove

Remove each one when its next Renovate update arrives.

- `marked`, `marked-katex-extension`, `dompurify` (frontend): only used by the Markdown preview, which isn't needed. See `remove-markdown-preview-plan.md`.
