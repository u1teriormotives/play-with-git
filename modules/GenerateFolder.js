import child_process from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dictionary = [
  "app",
  "react",
  "preact",
  "next",
  "cxx",
  "c",
  "web",
  "website",
  "project",
  "python",
  "interpreter",
  "git",
  "github",
  "gitea",
  "music",
  "ship",
  "legendary",
  "nuxt",
  "javascript",
  "typescipt",
  "ts",
  "js",
  "py",
  "go",
  "rust",
  "rs",
  "iron",
  "sulfur",
  "gold",
  "silver",
  "ag",
  "au",
  "fe",
  "cuprum",
  "cu",
  "ferrum",
  "argentum",
  "aurum",
  "s",
  "asm",
  "arm",
  "o",
  "objective",
  "song",
];
const delimiters = ["-", "_", ".", "+"];

export default async function () {
  const randomElement = (array) =>
    Array.isArray(array) ? array[crypto.randomInt(array.length)] : array;

  let folderName = "";

  const nameParts = crypto.randomInt(2, 7);
  const lastIndex = nameParts - 1;
  for (let i = 0; i < nameParts; i++) {
    const part = randomElement(dictionary);
    folderName += part;
    if (i !== lastIndex) {
      folderName += randomElement(delimiters);
    }
  }

  const folderPath = path.join(__dirname, "..", "workspace", folderName);
  await new Promise((resolve, reject) => {
    fs.mkdir(folderPath).then(resolve).catch(reject);
  });
  await new Promise((resolve, reject) => {
    const proc = child_process.exec(`git init ${folderPath}`);

    proc.once("exit", resolve);
    proc.on("error", console.error);
  });

  return folderPath;
}
