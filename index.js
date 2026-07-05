import child_process from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import GenerateFileName from "./modules/GenerateFileName.js";
import GenerateFolder from "./modules/GenerateFolder.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const toGen = 3;
const files = await fs.readdir(path.join(__dirname, "assets"), "utf8");

async function main() {
  const randomElement = (array) =>
    Array.isArray(array) ? array[crypto.randomInt(array.length)] : array;
  const wait = (s) => new Promise((resolve) => setTimeout(resolve, s * 1000));

  for (let i = 0; i < toGen; i++) {
    const FolderPath = await GenerateFolder();
    console.log(FolderPath);

    const numFiles = crypto.randomInt(50, 118);
    for (let x = 0; x < numFiles; x++) {
      const fpath = path.join(FolderPath, GenerateFileName());
      const ofile = randomElement(files);

      const hash = crypto.createHash("sha512");
      hash.update(fpath);

      await fs.cp(path.join(__dirname, "assets", ofile), fpath);

      await new Promise((resolve, reject) => {
        const proc = child_process.exec(`git add "${fpath}"`, {
          cwd: FolderPath,
        });

        proc.once("exit", resolve);
        proc.on("error", console.error);
      }).then(() => console.log(`Added ${fpath}`));

      await new Promise((resolve, reject) => {
        const proc = child_process.exec(
          `git commit "${fpath}" -m ${hash.digest("hex")}`,
          { cwd: FolderPath },
        );

        proc.once("exit", resolve);
        proc.on("error", console.error);
      }).then(() => console.log(`Committed ${fpath}`));
    }
  }
}

(async () => await main())();
