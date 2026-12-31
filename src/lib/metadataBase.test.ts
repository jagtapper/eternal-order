import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  metadataBaseFromEnv,
  metadataBaseFromRequest,
} from "./metadataBase";

describe("metadataBaseFromEnv", () => {
  it("uses the deploy preview origin when Netlify marks a preview build", () => {
    const previousContext = process.env.CONTEXT;
    const previousPrime = process.env.DEPLOY_PRIME_URL;
    process.env.CONTEXT = "deploy-preview";
    process.env.DEPLOY_PRIME_URL =
      "https://deploy-preview-6--eternal-order.netlify.app";
    try {
      assert.equal(
        metadataBaseFromEnv(),
        "https://deploy-preview-6--eternal-order.netlify.app",
      );
    } finally {
      if (previousContext === undefined) delete process.env.CONTEXT;
      else process.env.CONTEXT = previousContext;
      if (previousPrime === undefined) delete process.env.DEPLOY_PRIME_URL;
      else process.env.DEPLOY_PRIME_URL = previousPrime;
    }
  });
});

describe("metadataBaseFromRequest", () => {
  it("keeps homepage social tags on the preview host at request time", () => {
    assert.equal(
      metadataBaseFromRequest(
        "deploy-preview-6--eternal-order.netlify.app",
        "https",
      ),
      "https://deploy-preview-6--eternal-order.netlify.app",
    );
  });

  it("ignores an untrusted host header", () => {
    assert.equal(
      metadataBaseFromRequest("evil.example", "https"),
      metadataBaseFromEnv(),
    );
  });
});
