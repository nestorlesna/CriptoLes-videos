// Uso (desde la raíz, después de --verificar): node plantilla/largos/retomar-dudosas.mjs <slug>  — rehace con --retomar las oraciones que Whisper oyó mal en palabras comunes
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const slug = process.argv[2];
const dir = `videos/_largos/${slug}`;
const meta = JSON.parse(readFileSync(`${dir}/tomas_meta.json`, "utf8"));
const req = JSON.parse(readFileSync(`${dir}/tomas_request.json`, "utf8")).lines;
const txt = Object.fromEntries(req.map((l) => [l.id, l.esperado]));
const ign = /^(\d.*|ether|ethereum|vitalik|buterin|gavin|wood|hoskinson|charles|lubin|joseph|cryptokitties|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|diecinueve|treinta|veintiún|veinte|uno|mil|millones|millón|novecientos|ochenta|catorce|ciento|cientos|noventa|coma|por|pensa|queres|revisa|recorda|lee|pagas|elegis|nft|dao|classic|polkadot|cardano|solidity|evm|erc|eip|mev|gwei|dencun|pectra|fusaka|shanghai|glamsterdam|usds|dai|usdt|usdc|tether|usd|coin|uniswap|aave|chainlink|blobs?|rollup|slashing|nonce|require|y|un|de|el|la|es|a|o|en|lo|al|con)$/i;
const frags = [];
for (const m of meta) {
  if (m.score >= 1) continue;
  if (!(m.faltan || []).some((w) => !ign.test(w))) continue;
  const t = txt[m.id]; if (!t) continue;
  frags.push(t.slice(0, 45));
}
console.log(`${frags.length} oraciones a retomar`);
const args = ["plantilla/largos/make-largo.mjs", slug, "--no-check", "--no-snapshot"];
for (const f of frags) args.push("--retomar", f);
const r = spawnSync("node", args, { stdio: "inherit" });
process.exit(r.status ?? 1);
