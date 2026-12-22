// One sentence of explanation for a reply that never arrived.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "I saw your message and composed three perfect replies in my head, then my phone died, the charger vanished, and by morning replying felt like filing a late tax return.";

const LIMIT = 240;
if (excuse.length === 0 || excuse.length > LIMIT) {
  throw new Error(`excuse is ${excuse.length} characters; the limit is ${LIMIT}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${excuse}\n`, "utf8");
process.stdout.write(excuse + "\n");
