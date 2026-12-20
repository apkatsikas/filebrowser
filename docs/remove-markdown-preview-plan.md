# Plan: remove the Markdown preview from the editor

## Why

- The deployment is used for listing and deleting files (see `e2e/tests/`); rendered Markdown preview is not needed.
- It is the only user of `marked`, `marked-katex-extension` (and, through it, KaTeX) and `dompurify`, so removing it drops three direct dependencies.
- It is the only place the editor renders file content as HTML (`v-html`), so removing it also removes that attack surface.
- `.md` files keep working: they still open in the editor as plain text, like any other text file.

## Steps

1. `frontend/src/views/files/Editor.vue`, template:
   - Remove the `<action icon="preview" … @action="preview()" v-show="isMarkdownFile" />` header button.
   - Remove the `#preview-container` div (`class="md_preview"`, `v-html="previewContent"`).
   - Change `<form v-show="!isPreview || !isMarkdownFile" id="editor">` to a plain `<form id="editor">`.
2. `Editor.vue`, script:
   - Remove the imports of `DOMPurify` from `dompurify`, `marked` from `marked`, and `markedKatex` from `marked-katex-extension`.
   - Remove `isPreview`, `previewContent`, `isMarkdownFile`, `katexOptions` and the `marked.use(markedKatex(...))` call.
   - Remove the `watchEffect` in `onMounted` that renders the preview, and drop `watchEffect` from the `vue` import if nothing else uses it.
   - Remove the `preview()` toggle function.
3. Styles: delete `frontend/src/css/mdPreview.css` and its `@import "./mdPreview.css";` in `src/css/styles.css`.
4. Strings: remove `buttons.preview` from `src/i18n/en.json` if nothing else references it. The second `"preview"` key at around line 297 is in another section; check its users before touching it. If `vue-i18n` is replaced first (see `remove-vue-i18n-plan.md`), only `en.json` needs editing.
5. `cd frontend && pnpm remove marked marked-katex-extension dompurify`, then confirm with `pnpm why katex` that KaTeX has left the lockfile.

## Out of scope

- The separate file `Preview` view (`src/views/files/Preview.vue`), which shows images, video, audio and PDFs; it doesn't use these libraries.
- Ace editor syntax highlighting for Markdown, which comes from `ace-builds` and stays.

## Verification

- `pnpm run typecheck`, `pnpm run lint`, `pnpm test`, `pnpm run build`.
- `grep -rn "marked\|dompurify\|DOMPurify\|katex\|md_preview" frontend/src` returns nothing.
- `cd e2e && pnpm run e2e` passes on desktop and mobile.
- Manually: open a `.md` file and confirm that it loads in the editor, has no Preview button, and saves normally; open a non-Markdown text file and confirm nothing changed.
