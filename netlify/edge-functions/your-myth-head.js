const GA_ID = "G-YQZVE9VQ1N";
const OG_IMAGE = "https://eternalorder.org/opengraph-image";
const OG_WIDTH = "1200";
const OG_HEIGHT = "630";
const EM_DASH = "\u2014";

const DESCRIPTION_KEYS = new Set([
  "description",
  "og:description",
  "twitter:description",
]);

const TITLE_KEYS = new Set(["og:title", "twitter:title", "og:image:alt"]);

const GA_SNIPPET = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>
      window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');
      (function(){var last=location.href;function send(){if(location.href===last)return;last=location.href;gtag('event','page_view',{page_location:location.href,page_path:location.pathname+location.search,page_title:document.title});}var push=history.pushState;history.pushState=function(){push.apply(this,arguments);send();};var replace=history.replaceState;history.replaceState=function(){replace.apply(this,arguments);send();};window.addEventListener('popstate',send);})();
    </script>`;

function plainSeparator(value) {
  return value
    .replace(/&mdash;/gi, " | ")
    .replace(/&#8212;/g, " | ")
    .replace(/&#x2014;/gi, " | ")
    .replace(new RegExp(`\\s*${EM_DASH}\\s*`, "g"), " | ");
}

function readAttr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  if (!match) return null;
  return match[2] ?? match[3] ?? "";
}

function writeAttr(tag, name, value) {
  const pattern = new RegExp(`(\\b${name}\\s*=\\s*)("[^"]*"|'[^']*')`, "i");
  if (pattern.test(tag)) {
    return tag.replace(pattern, `$1"${value}"`);
  }
  return tag.replace(/\/?>$/, ` ${name}="${value}">`);
}

function metaKey(tag) {
  return (readAttr(tag, "property") || readAttr(tag, "name") || "").toLowerCase();
}

function upsertMeta(head, attr, key, value) {
  const tags = head.match(/<meta\b[^>]*>/gi) || [];
  const existing = tags.find((tag) => {
    const currentAttr = readAttr(tag, attr);
    return currentAttr && currentAttr.toLowerCase() === key;
  });
  if (existing) {
    return head.replace(existing, writeAttr(existing, "content", value));
  }
  return head.replace(
    /<\/title>/i,
    `</title>\n    <meta ${attr}="${key}" content="${value}" />`,
  );
}

export function rewriteYourMythHead(html) {
  const headOpen = html.search(/<head\b[^>]*>/i);
  const headClose = html.search(/<\/head>/i);
  if (headOpen < 0 || headClose < 0 || headClose < headOpen) return html;

  const before = html.slice(0, headOpen);
  let head = html.slice(headOpen, headClose);
  const after = html.slice(headClose);

  head = head.replace(/<title\b[^>]*>([\s\S]*?)<\/title>/i, (_match, text) => {
    return `<title>${plainSeparator(text)}</title>`;
  });

  head = head.replace(/<meta\b[^>]*>/gi, (tag) => {
    const key = metaKey(tag);
    const content = readAttr(tag, "content");
    if (content == null) return tag;
    if (TITLE_KEYS.has(key) || DESCRIPTION_KEYS.has(key)) {
      return writeAttr(tag, "content", plainSeparator(content));
    }
    if (key === "og:image" || key === "twitter:image") {
      return writeAttr(tag, "content", OG_IMAGE);
    }
    if (key === "og:image:width" || key === "twitter:image:width") {
      return writeAttr(tag, "content", OG_WIDTH);
    }
    if (key === "og:image:height" || key === "twitter:image:height") {
      return writeAttr(tag, "content", OG_HEIGHT);
    }
    if (key === "twitter:card") {
      return writeAttr(tag, "content", "summary_large_image");
    }
    return tag;
  });

  head = upsertMeta(head, "property", "og:image", OG_IMAGE);
  head = upsertMeta(head, "property", "og:image:width", OG_WIDTH);
  head = upsertMeta(head, "property", "og:image:height", OG_HEIGHT);
  head = upsertMeta(head, "name", "twitter:card", "summary_large_image");
  head = upsertMeta(head, "name", "twitter:image", OG_IMAGE);
  head = upsertMeta(head, "name", "twitter:image:width", OG_WIDTH);
  head = upsertMeta(head, "name", "twitter:image:height", OG_HEIGHT);

  if (!head.includes(GA_ID)) {
    head = `${head}    ${GA_SNIPPET}\n  `;
  }

  return `${before}${head}${after}`;
}

function isHtml(response) {
  const type = response.headers.get("content-type") || "";
  return type.toLowerCase().includes("text/html");
}

export default async function handler(_request, context) {
  const response = await context.next();
  if (!isHtml(response)) return response;

  const html = await response.text();
  const rewritten = rewriteYourMythHead(html);
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  headers.delete("last-modified");
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "no-cache");
  headers.set("cdn-cache-control", "no-store");
  headers.set("netlify-cdn-cache-control", "no-store");

  return new Response(rewritten, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const config = {
  path: ["/your-myth", "/your-myth/*"],
  excludedPath: "/your-myth/assets/*",
};
