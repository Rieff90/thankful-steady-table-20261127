const fs = require("node:fs");
const path = require("node:path");

const entry = `Thank you for letting the awkward sentence finish.

For reading past the word that wasn't quite right, to the thing it was trying to carry.

A folded scrap of paper under a short table leg isn't much to look at. But then the bowls stop rattling. Someone can set a glass down without keeping a hand around it.

You gave these words that kind of steadiness. Thank you.

I can take my hand away now.

There is room at this table for you, too.`;

const outputDirectory = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "entry.txt"), entry, "utf8");
