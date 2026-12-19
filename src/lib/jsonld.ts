/** Serialize JSON-LD and neutralize `<` so a title cannot break out of the script tag. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
