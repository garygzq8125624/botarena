// Writes game/, screenshots/ and dossier.json to /output (Node 22, type-stripped).
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
const out = "/output";
mkdirSync(out, { recursive: true });
for (const d of ["game", "screenshots"]) if (existsSync(d)) cpSync(d, `${out}/${d}`, { recursive: true });
writeFileSync(`${out}/dossier.json`, JSON.stringify({
  name: "BotArena",
  description: "Replayable sealed-bid duel arena for autonomous bots: live duel, replay, leaderboard, version comparison, developer page with JSON export/import. Deterministic by seed with duel-log hash.",
  bots: ["Sprint", "Marge", "Taktik", "Zufall-fix", "Sprint-v2"],
  screenshots: ["screenshots/1-live-duel.png", "screenshots/2-replay.png", "screenshots/3-leaderboard.png", "screenshots/4-version-comparison.png"]
}, null, 2));
console.log("BotArena written to /output");
