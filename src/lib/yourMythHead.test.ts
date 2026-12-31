import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { rewriteYourMythHead } from "../../netlify/edge-functions/your-myth-head.js";

const sample = `<!doctype html>
<html>
  <head>
    <title>Your Living Myth \u2014 Eternal Order | Sanatan Dharma</title>
    <meta name="description" content="A quiet reading of the myth in your life." />
    <meta property="og:title" content="Your Living Myth \u2014 Eternal Order | Sanatan Dharma" />
    <meta property="og:description" content="A quiet reading of the myth in your life." />
    <meta property="og:image" content="https://eternalorder.org/your-myth/assets/visuals/og_your_living_myth.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Your Living Myth \u2014 Eternal Order | Sanatan Dharma" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="Your Living Myth \u2014 Eternal Order | Sanatan Dharma" />
    <meta name="twitter:description" content="A quiet reading of the myth in your life." />
    <meta name="twitter:image" content="https://eternalorder.org/your-myth/assets/visuals/og_your_living_myth.jpg" />
  </head>
  <body>
    <div id="root">Keep this body \u2014 unchanged.</div>
  </body>
</html>`;

describe("rewriteYourMythHead", () => {
  it("rewrites the head and leaves the body unchanged", () => {
    const rewritten = rewriteYourMythHead(sample);
    const head = rewritten.slice(0, rewritten.indexOf("</head>"));
    const body = rewritten.slice(rewritten.indexOf("<body"));

    assert.match(head, /<title>Your Living Myth \| Eternal Order \| Sanatan Dharma<\/title>/);
    assert.match(head, /property="og:title" content="Your Living Myth \| Eternal Order \| Sanatan Dharma"/);
    assert.match(head, /name="twitter:title" content="Your Living Myth \| Eternal Order \| Sanatan Dharma"/);
    assert.match(head, /property="og:image:alt" content="Your Living Myth \| Eternal Order \| Sanatan Dharma"/);
    assert.match(head, /property="og:image" content="https:\/\/eternalorder.org\/opengraph-image"/);
    assert.match(head, /name="twitter:image" content="https:\/\/eternalorder.org\/opengraph-image"/);
    assert.match(head, /property="og:image:width" content="1200"/);
    assert.match(head, /property="og:image:height" content="630"/);
    assert.match(head, /name="twitter:image:width" content="1200"/);
    assert.match(head, /name="twitter:image:height" content="630"/);
    assert.match(head, /name="twitter:card" content="summary_large_image"/);
    assert.match(head, /googletagmanager.com\/gtag\/js\?id=G-YQZVE9VQ1N/);
    assert.match(head, /gtag\('config','G-YQZVE9VQ1N'\)/);
    assert.match(head, /history\.pushState/);
    assert.equal(head.includes("\u2014"), false);
    assert.equal(head.includes("og_your_living_myth.jpg"), false);
    assert.equal(body, sample.slice(sample.indexOf("<body")));
    assert.equal(rewritten.includes("\u2014"), true);
  });

  it("does not inject the analytics snippet twice", () => {
    const once = rewriteYourMythHead(sample);
    const twice = rewriteYourMythHead(once);
    assert.equal(twice.split("G-YQZVE9VQ1N").length - 1, once.split("G-YQZVE9VQ1N").length - 1);
  });
});
