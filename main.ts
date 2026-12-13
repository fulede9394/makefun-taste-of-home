// Serves the one-line home recipe the grader will taste.
import fs from "node:fs";
import path from "node:path";

const recipeCard = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 200,
  line: "Grandma's chicken soup: simmer it with the lid cracked one wooden spoon's width, so golden fat beads on top, steam fogs the windows, and the house smells like Sunday by noon.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("recipe line must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("recipe line must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`recipe line exceeds ${cap} characters`);
  }
  return trimmed;
}

function serveLine(): void {
  const text = validate(recipeCard.line, recipeCard.characterCap);
  fs.mkdirSync(path.dirname(recipeCard.destination), { recursive: true });
  fs.writeFileSync(recipeCard.destination, `${text}\n`, "utf8");
}

serveLine();
