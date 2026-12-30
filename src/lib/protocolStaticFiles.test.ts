import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const files = [
  {
    path: "public/api/protocol/index.json",
    sha256: "ecbd81b3e23dff3eb16a99282ce2aa1d32f6c50b22d0da1a4d6292434e9606d5",
  },
  {
    path: "public/api/protocol/rubric.json",
    sha256: "56c6dc2cfb37b957bd24c4e63c7d00af23bdb1fba415223b3d2acd726899a350",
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
