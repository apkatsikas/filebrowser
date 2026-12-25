#!/usr/bin/env bash
# Writes a Markdown report of deprecated npm packages, comparing HEAD to BASE_REF.
# Usage: BASE_REF=HEAD^1 deprecations-report.sh <output.md>
# The output file is left empty when nothing is deprecated.
set -euo pipefail

out=$1
base_ref=${BASE_REF:-HEAD^1}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# audit <ref> <project> <result.json>
audit() {
  local dir="$tmp/$1/$2" file
  mkdir -p "$dir"
  for file in package.json pnpm-lock.yaml pnpm-workspace.yaml; do
    git show "$1:$2/$file" >"$dir/$file" 2>/dev/null || rm -f "$dir/$file"
  done
  if [[ ! -f "$dir/pnpm-lock.yaml" ]]; then
    echo '[]' >"$3"
    return
  fi
  # Exits 1 when it finds deprecations, so check the output, not the exit code.
  (cd "$dir" && pnpm audit deprecations --json) >"$3" || true
  if ! jq -se 'length == 1 and (.[0] | type == "array")' "$3" >/dev/null; then
    echo "pnpm audit deprecations failed for $2 at $1:" >&2
    cat "$3" >&2
    return 1
  fi
}

for project in frontend e2e; do
  audit "$base_ref" "$project" "$tmp/base-$project.json"
  audit HEAD "$project" "$tmp/head-$project.json"
  jq -n --arg project "$project" \
    --slurpfile base "$tmp/base-$project.json" \
    --slurpfile head "$tmp/head-$project.json" '
      ($base[0] | map("\(.name)@\(.version)")) as $known
      | $head[0][]
      | . + {project: $project, new: (("\(.name)@\(.version)" | IN($known[])) | not)}
    '
done | jq -rs '
  # Registry text is untrusted: code spans stop it from pinging people or adding markup.
  def code: tostring | gsub("[`\\s]+"; " ") | gsub("\\|"; "/") | "`\(.)`";
  def row: "| \("\(.name)@\(.version)" | code) | \(.project) | \((.via // []) | map(code) | join(", ")) | \(.deprecated | code) |";
  def table: "| Package | Project | Via | Message |\n| --- | --- | --- | --- |\n" + (map(row) | join("\n"));
  map(select(.new)) as $new | map(select(.new | not)) as $old
  | if length == 0 then empty else
      "### Deprecated packages\n",
      (if ($new | length) > 0
        then "**\($new | length) added by this PR**\n\n\($new | table)\n"
        else "None added by this PR.\n" end),
      (if ($old | length) > 0
        then "<details><summary>\($old | length) already on the base branch</summary>\n\n\($old | table)\n\n</details>"
        else empty end)
    end
' >"$out"
