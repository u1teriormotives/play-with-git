import crypto from "node:crypto";

const dictionary = [
  "super",
  "vague",
  "song",
  "generator",
  "file",
  "name",
  "folder",
  "git",
  "face",
  "card",
  "style",
  "script",
  "too",
  "bee",
  "hive",
  "legendary",
  "cross",
  "arid",
  "desert",
  "arctic",
  "fox",
  "cat",
  "dog",
  "person",
  "human",
  "low",
  "cras",
  "brass",
  "pottery",
  "private",
  "petty",
  "pretty",
  "beautiful",
  "taxidermy",
  "window",
  "down",
  "up",
  "much",
  "less",
  "below",
  "guesser",
  "little",
];
const fileExtensions = [
  "js",
  "ts",
  "png",
  "jpg",
  "txt",
  "jpeg",
  "rs",
  "ico",
  "iso",
  "cs",
  "c",
  "css",
  "html",
  "htm",
  "o",
  "s",
  "py",
  "m",
  "h",
  "hxx",
  "cxx",
  "cpp",
  "cc",
  "hh",
];
const delimiters = ["-", "_", "+"];

export default function () {
  const randomElement = (array) =>
    Array.isArray(array) ? array[crypto.randomInt(array.length)] : array;

  const fileNameParts = crypto.randomInt(2, 7);
  const lastIndex = fileNameParts - 1;
  let fname = "";

  for (let i = 0; i < fileNameParts; i++) {
    const part = randomElement(dictionary);
    fname += part;
    if (i !== lastIndex) fname += randomElement(delimiters);
  }
  fname += `.${randomElement(fileExtensions)}`;

  return fname;
}
