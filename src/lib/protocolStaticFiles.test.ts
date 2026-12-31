import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const files = [
  {
    path: "public/api/protocol/index.json",
    sha256: "819fdca37b6162e40a5b9bbd661dde0119dc5d44b0853cda84e1bce086de5262",
  },
  {
    path: "public/api/protocol/rubric.json",
    sha256: "2615e383bbdcbda19ea0eb621a8597786345f1c7b9aa5068c0a87f4612a2119c",
  },
] as const;

describe("approved protocol static files", () => {
  it("keeps the published JSON bytes unchanged", () => {
    for (const file of files) {
      const body = readFileSync(file.path);
      const digest = createHash("sha256").update(body).digest("hex");
      assert.equal(digest, file.sha256, file.path);
      JSON.parse(body.toString("utf8"));
    }
  });
});
