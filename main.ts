const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = "In 2027, an AI agent will take out the first Bitcoin-backed loan — borrowing dollars against BTC it earned itself.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
