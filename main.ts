// ETH Tomorrow: Sharpest Price Call Wins
// Writes one sharp ETH call for the next trading day to entry.txt.
// Call as of 9 Dec 2026: ETH ~$1,433, down ~14.6% over 7 days, fear at
// extreme levels, 24h range $1,407-$1,467. Direction: down. Catalyst: net
// outflows from spot ETH ETFs draining bids while Bitcoin holds under
// $48,000. Invalidation: a daily close above $1,467 (the 8 Dec high),
// which would prove the downtrend has broken.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Final call: down on ETF outflows, invalidated by a daily close above $1,467.
const entry =
  "ETH falls tomorrow as net outflows from spot ETH ETFs keep draining bids while Bitcoin holds under $48,000. A daily close above $1,467 kills the call.";

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
