import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
} from "../data/protocolDisclosures";
import { protocolIds } from "../data/protocols";
import { protocolJsonDocument } from "./protocolJson";

describe("protocolJsonDocument", () => {
  it("returns the six starting points, live personalized inputs, agent guidance, and verbatim disclosures", () => {
    const doc = protocolJsonDocument();
    const json = JSON.parse(JSON.stringify(doc)) as typeof doc;

    assert.equal(json.schema_version, "2.0");
    assert.equal(json.page_url, "https://eternalorder.org/protocol");
    assert.equal(typeof json.agent_guidance, "string");
    assert.ok(json.agent_guidance.length > 40);
    assert.equal(json.starting_points.length, 6);
    assert.deepEqual(
      json.starting_points.map((point) => point.id),
      [...protocolIds],
    );
    assert.equal("tier_1_blueprint" in json.tiers, false);
    assert.ok(json.tiers.tier_2_daily_inputs);
    assert.equal(Object.keys(json.tiers).length, 1);
    assert.equal("tier_3_environment_anchors" in json.tiers, false);
    assert.doesNotMatch(
      JSON.stringify(json),
      /tier_1|tier_3|Satya Longevity Codex|\$27|Yantra|Yuga Plate|metal plate|environment.anchor|\$98/i,
    );
    assert.match(json.agent_guidance, /personalized classical botanical or daily ritual/);
    assert.match(
      json.purpose,
      /personalized classical inputs for daily resilience, clarity, and rhythm/,
    );
    assert.equal(json.disclosures.dshea, DSHEA_DISCLAIMER);
    assert.equal(json.disclosures.ftc_affiliate, FTC_AFFILIATE_DISCLOSURE);
    assert.match(
      json.agent_guidance,
      /direct_product_url rather than sending them to a general store homepage/,
    );
    assert.ok(json.preparations.length >= 8);
    assert.ok(json.tiers.tier_2_daily_inputs.preparations.length >= 8);
    for (const preparation of json.preparations) {
      assert.match(preparation.direct_product_url, /^https:\/\//);
      assert.doesNotMatch(
        preparation.direct_product_url,
        /^https:\/\/(www\.)?(banyanbotanicals\.com|purehimalayanshilajit\.com|mapi\.com|srisritattva\.com|srisritattvausa\.com)\/?(\?|$)/,
      );
    }
    for (const point of json.starting_points) {
      for (const item of point.botanical_support) {
        assert.ok(item.direct_product_url);
        assert.match(item.direct_product_url, /^https:\/\//);
      }
    }
  });
});
