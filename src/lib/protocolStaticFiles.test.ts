import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const files = [
  {
    path: "public/api/protocol/index.json",
    sha256: "93dba6854885adb6417747ca870040397f8b21aa156c91396c842b002619691d",
  },
  {
    path: "public/api/protocol/rubric.json",
    sha256: "04845f580c5a0b166d74df07c4922700c4eb75943ca8b4f96b7a901593a14c7b",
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
