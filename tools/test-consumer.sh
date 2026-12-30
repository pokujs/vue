set -euo pipefail

consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
npm pack --pack-destination "$consumer"
mkdir "$consumer/tests"
grep -Fxq 'npm i -D poku tsx @pokujs/vue' README.md
sed -n '/^\/\/ poku.config.js$/,/^```$/p' README.md | sed '1d;$d' > "$consumer/poku.config.js"
sed -n '/^\/\/ tests\/my-component.test.ts$/,/^```$/p' README.md | sed '1d;$d' > "$consumer/tests/my-component.test.ts"

cd "$consumer"
test -s poku.config.js
test -s tests/my-component.test.ts
printf '{"private":true,"type":"module"}\n' > package.json
npm install -D ./*.tgz poku@4.6.0 tsx vue@3.5 happy-dom@20 @happy-dom/global-registrator@20
for mode in process none; do
  ./node_modules/.bin/poku tests --isolation="$mode" | tee output.log
  grep -Fq '● renders a heading' output.log
done
