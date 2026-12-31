import fs from "node:fs";
import path from "node:path";
import { protocolJsonDocument } from "../src/lib/protocolJson";

const dest = path.join(process.cwd(), "public", "protocol.json");
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, `${JSON.stringify(protocolJsonDocument(), null, 2)}\n`);
console.log("Wrote public/protocol.json");
