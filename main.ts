import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDirectory)[0];
const bytes = readFileSync(inputDirectory + "/" + name);

for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  const isUpperCase = byte >= 65 && byte <= 90;
  const isLowerCase = byte >= 97 && byte <= 122;
  if (isUpperCase || isLowerCase) {
    bytes[index] = byte ^ 32;
  }
}

writeFileSync(outputDirectory + "/" + name.replace(/\.in$/, ".out"), bytes);
