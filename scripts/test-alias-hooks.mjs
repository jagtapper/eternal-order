import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");

function existingFile(base) {
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.mjs`, path.join(base, "index.ts")];
  return candidates.find((candidate) => existsSync(candidate) && !candidate.endsWith("/"));
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const found = existingFile(path.join(root, "src", specifier.slice(2)));
    if (found) return { shortCircuit: true, url: pathToFileURL(found).href };
  }

  if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    context.parentURL &&
    !path.extname(specifier)
  ) {
    const parent = path.dirname(fileURLToPath(context.parentURL));
    const found = existingFile(path.resolve(parent, specifier));
    if (found) return { shortCircuit: true, url: pathToFileURL(found).href };
  }

  return nextResolve(specifier, context);
}
