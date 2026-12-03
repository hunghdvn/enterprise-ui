#!/usr/bin/env bash
# React 18 compatibility pass — proves the library and its published
# declarations still work for React 18.3 consumers while development runs on 19.
#
#   scripts/check-react18-compat.sh <react19-test-log>
#
# The argument is the captured `npm test` output already produced under React
# 19 (CI tees it from the unit-test step); the gate diffs it against a fresh
# React 18 run. The four React packages are pinned, plus the transitive
# @types/prop-types/csstype/scheduler versions, because the React 18 graph is no
# longer in package-lock.json and would otherwise float.
#
# The tree and packages/components/dist are restored to React 19 on exit, so a
# step appended afterwards (or a release publish) still runs on the baseline.
set -euo pipefail

react19_log="${1:-/tmp/react19-tests.log}"
repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

if [ ! -s "$react19_log" ]; then
  echo "missing or empty React 19 test log: $react19_log" >&2
  echo "capture the React 19 run first: npm test 2>&1 | tee $react19_log" >&2
  exit 1
fi

log_dir="$(mktemp -d)"
restore() {
  status=$?
  echo '==> Restoring the React 19 tree and its declarations'
  if ! npm ci >/dev/null; then
    echo 'failed to restore the React 19 dependencies' >&2
    status=1
  elif ! npm run build --workspace=@enterpriseui/components >/dev/null; then
    echo 'failed to rebuild packages/components/dist with React 19 types' >&2
    status=1
  fi
  rm -rf "$log_dir"
  exit "$status"
}
trap restore EXIT

echo '==> Installing React 18.3.1 with pinned React 18 types'
before_manifest="$(git hash-object package.json package-lock.json)"
npm install --no-save --workspaces=false \
  react@18.3.1 react-dom@18.3.1 \
  @types/react@18.3.31 @types/react-dom@18.3.7 \
  @types/prop-types@15.7.15 csstype@3.2.3 scheduler@0.23.2

echo '==> Verifying every workspace resolves React 18'
node -e "const v=require('react/package.json').version; if (!v.startsWith('18.')) { console.error('root react expected 18.x, got '+v); process.exit(1) }"
for workspace in packages/components apps/shared apps/docs apps/showcase; do
  (
    cd "$workspace"
    node -e "for (const p of ['react','react-dom','@types/react','@types/react-dom']) { const v=require(p+'/package.json').version; if (!v.startsWith('18.')) { console.error(process.cwd()+' '+p+' expected 18.x, got '+v); process.exit(1) } }"
  )
done

echo '==> Verifying the swap did not rewrite package.json or the lockfile'
after_manifest="$(git hash-object package.json package-lock.json)"
if [ "$before_manifest" != "$after_manifest" ]; then
  echo 'npm install modified package.json or package-lock.json; --no-save is not holding' >&2
  git diff -- package.json package-lock.json >&2
  exit 1
fi

echo '==> Running component and demo-shared tests under React 18'
npm run test --workspace=@enterpriseui/components 2>&1 | tee "$log_dir/react18-tests.log"
npm run test --workspace=@enterpriseui/demo-shared 2>&1 | tee -a "$log_dir/react18-tests.log"

echo '==> Typechecking components, demo-shared and docs snippets under React 18 types'
npm run typecheck --workspace=@enterpriseui/components
npm run typecheck --workspace=@enterpriseui/demo-shared
npm run docs:snippets

echo '==> Typechecking the React 19-built declarations as a React 18 consumer'
npm run check:dist-types

echo '==> Rebuilding declarations with React 18 types'
npm run build --workspace=@enterpriseui/components
npm run check:dist-types

echo '==> Checking for React 19-only warnings'
npm run check:react-warnings -- "$react19_log" "$log_dir/react18-tests.log"
