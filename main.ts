// Rapid BTC Call Sprint — one committed Bitcoin price call.
// Reads nothing from the network: the call is fixed at build time from
// the market facts at entry (BTC ~$44.7k, flushed to a $42,000 intraday
// low, down ~15-17% in 24h and ~19% in a week, below realized price
// ~$52,900 after forced liquidations of leveraged longs).
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The call: a relief bounce off the flush low. Forced selling exhausts,
// dip buyers step in below realized price, and price reclaims $50,000.
const CALL =
  "Bitcoin bounces off the $42,000 flush toward $50,000 within two weeks as forced long liquidations exhaust and dip buyers step in below realized price.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, CALL + "\n", "utf8");
