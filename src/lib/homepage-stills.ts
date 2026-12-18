const TILES = new Set([
  "hero-stepwell",
  "cover-why-is-ram-blue",
  "cover-antahkarana",
  "note-prana",
  "cover-rta",
  "cover-unity-essay",
  "varna-brahmana",
  "varna-kshatriya",
  "varna-vaishya",
  "varna-shudra",
  "dharma-svadharma",
  "dharma-rashtra",
  "dharma-kula",
  "dharma-sanatana",
  "yuga-satya",
  "yuga-treta",
  "yuga-dvapara",
  "yuga-kali",
  "epics-rivers",
  "unity-fort",
  "element-earth",
  "element-water",
  "element-fire",
  "element-air",
  "element-space",
  "nectar-curd",
  "nectar-milk",
  "nectar-ghee",
  "nectar-honey",
  "nectar-sugar",
  "featured-manuscript",
  "mind-citta",
  "mind-manas",
  "mind-buddhi",
  "mind-ahamkara",
]);

/** Homepage editorial tiles use the Nano Banana 3 webp set. Inner pages keep the jpg. */
export function homepageStill(src: string) {
  const match = src.match(/^\/images\/([a-z0-9-]+)\.jpg$/);
  if (match && TILES.has(match[1])) return `/images/${match[1]}.webp`;
  return src;
}
