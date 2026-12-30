import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
  TESTING_LIMITATION_NOTE,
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
    assert.equal(
      json.purpose,
      "Sharira-Sadhana: personalized classical botanicals and daily ritual tools to strengthen the vessel for the long arc ahead. Educational only.",
    );
    assert.doesNotMatch(json.purpose, /Satya Yuga|as we enter/i);
    assert.equal(json.disclosures.dshea, DSHEA_DISCLAIMER);
    assert.equal(json.disclosures.ftc_affiliate, FTC_AFFILIATE_DISCLOSURE);
    assert.equal(json.disclosures.testing_limitation, TESTING_LIMITATION_NOTE);
    assert.doesNotMatch(TESTING_LIMITATION_NOTE, /\u2014/);
    assert.match(
      json.agent_guidance,
      /direct_product_url rather than sending them to a general store homepage/,
    );
    assert.ok(json.preparations.length >= 8);
    assert.ok(json.tiers.tier_2_daily_inputs.preparations.length >= 8);

    const byId = Object.fromEntries(
      json.preparations.map((preparation) => [preparation.id, preparation]),
    );
    assert.equal(byId.ashwagandha.slug, "ashwagandha");
    assert.equal(
      byId.ashwagandha.anchorUrl,
      "https://eternalorder.org/protocol#ashwagandha",
    );
    assert.equal(byId["brahmi-gotu-kola"].slug, "gotu-kola");
    assert.equal(byId.shilajit.slug, "shilajit-resin");
    assert.equal(byId["tongue-cleaner"].slug, "copper-tongue-scraper");
    assert.deepEqual(
      json.preparations.map((preparation) => preparation.slug).sort(),
      [
        "ashwagandha",
        "chyawanprash",
        "copper-tongue-scraper",
        "gotu-kola",
        "kansa-wand",
        "shilajit-resin",
        "triphala",
        "tulsi",
      ],
    );
    assert.equal(byId.ashwagandha.link_type, "fullscript");
    assert.match(
      byId.ashwagandha.direct_product_url ?? "",
      /^https:\/\/us\.fullscript\.com\/s\/pjagtap\/shop\/product\/U3ByZWU6OlByb2R1Y3QtNTY0OTE=/,
    );
    assert.equal(byId.triphala.link_type, "fullscript");
    assert.equal(byId["brahmi-gotu-kola"].name, "Gotu Kola");
    assert.equal(byId["brahmi-gotu-kola"].link_type, "fullscript");
    assert.equal(byId.shilajit.name, "Shilajit resin");
    assert.equal(byId.shilajit.partner, "Trace Minerals Research");
    assert.equal(byId.shilajit.link_type, "fullscript");
    assert.equal(byId.tulsi.link_type, "direct");
    assert.match(
      byId.tulsi.direct_product_url ?? "",
      /^https:\/\/www\.banyanbotanicals\.com\/products\/tulsi-tablets/,
    );
    assert.equal(byId.chyawanprash.link_type, "direct");
    assert.equal(byId["tongue-cleaner"].name, "Copper tongue cleaner");
    assert.equal(byId["tongue-cleaner"].partner, "PAAVANI Ayurveda");
    assert.equal(byId["tongue-cleaner"].link_type, "direct");
    assert.match(
      byId["tongue-cleaner"].direct_product_url ?? "",
      /^https:\/\/paavaniayurveda\.com\/products\/copper-tongue-cleaner/,
    );
    assert.equal(byId["kansa-wand"].link_type, "direct");
    assert.deepEqual(
      json.tiers.tier_2_daily_inputs.partners.map((source) => source.key),
      ["fullscript", "banyan", "srisri", "paavani"],
    );
    assert.doesNotMatch(
      JSON.stringify(json.tiers.tier_2_daily_inputs.partners),
      /Pure Himalayan Shilajit|Maharishi Ayurveda/,
    );

    for (const preparation of json.preparations) {
      assert.ok(preparation.direct_product_url);
      assert.match(preparation.direct_product_url, /^https:\/\//);
    }
    for (const point of json.starting_points) {
      for (const item of point.botanical_support) {
        if (item.direct_product_url) {
          assert.match(item.direct_product_url, /^https:\/\//);
        }
      }
    }
  });
});
