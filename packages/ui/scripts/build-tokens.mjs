// tokens.json → src/tokens.css (Tailwind v4 @theme).
// 직접 수정하지 말고 tokens.json을 고친 뒤 `pnpm --filter @udongq/ui tokens`를 실행하세요.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
const tokens = JSON.parse(readFileSync(new URL("tokens.json", root), "utf8"));

const lines = [];
for (const [name, value] of Object.entries(tokens.color ?? {})) lines.push(`  --color-${name}: ${value};`);
for (const [name, value] of Object.entries(tokens.font ?? {})) lines.push(`  --font-${name}: ${value};`);
for (const [name, value] of Object.entries(tokens.spacing ?? {})) lines.push(`  --spacing-${name}: ${value};`);

// initial: Tailwind 기본 색·글꼴·간격을 지워 tokens.json 값만 쓰게 한다.
const css = `/* 자동 생성 파일: packages/ui/tokens.json에서 만들어집니다. 직접 수정 금지. */
@theme {
  --color-*: initial;
  --font-*: initial;
  --spacing-*: initial;
${lines.join("\n")}
}
`;

const out = fileURLToPath(new URL("src/tokens.css", root));
writeFileSync(out, css);
console.log(`tokens → ${out}`);
