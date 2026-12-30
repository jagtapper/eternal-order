import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fitOgHeadline } from "./ogHeadline";

describe("fitOgHeadline", () => {
  it("keeps short titles intact", () => {
    assert.deepEqual(fitOgHeadline("The mint and the seal"), {
      text: "The mint and the seal",
      fontSize: 60,
    });
  });

  it("truncates long titles without an em dash", () => {
    const fitted = fitOgHeadline(
      "A very long Yuga Signal title that keeps going past the social card measure and still needs to remain readable when the preview is small",
    );
    assert.ok(fitted.text.endsWith("..."));
    assert.ok(fitted.text.length <= 132);
    assert.equal(fitted.text.includes("\u2014"), false);
  });
});
