import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
} from "../data/protocolDisclosures";
import { protocolIds } from "../data/protocols";
import { protocolJsonDocument } from "./protocolJson";

describe("protocolJsonDocument", () => {
  it("returns the six starting points, three tiers, agent guidance, and verbatim disclosures", () => {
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
    assert.ok(json.tiers.tier_1_blueprint);
    assert.ok(json.tiers.tier_2_daily_inputs);
    assert.ok(json.tiers.tier_3_environment_anchors);
    assert.equal(json.tiers.tier_1_blueprint.price, "$27");
    assert.equal(json.tiers.tier_3_environment_anchors.price, "$98");
    assert.equal(json.disclosures.dshea, DSHEA_DISCLAIMER);
    assert.equal(json.disclosures.ftc_affiliate, FTC_AFFILIATE_DISCLOSURE);
  });
});
