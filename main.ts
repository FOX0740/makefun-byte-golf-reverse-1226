import { readFileSync, writeFileSync, readdirSync } from "fs";
const [name] = readdirSync("/input");
const text = readFileSync("/input/" + name, "utf8");
const answer = text.split("\n").map((line) => [...line].reverse().join("")).join("\n");
writeFileSync("/output/" + name.slice(0, -2) + "out", text && !text.endsWith("\n") ? answer + "\n" : answer);
