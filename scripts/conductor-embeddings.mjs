import { writeFileSync } from "node:fs";
import { pipeline } from "@huggingface/transformers";
import { MODEL, intents } from "../src/app/train/conductor-data.ts";

const examples = [...new Set(intents.flatMap((intent) => intent.examples))];
const extractor = await pipeline("feature-extraction", MODEL.id, { dtype: "q8" });
const output = await extractor(examples, { pooling: MODEL.pooling, normalize: true });
const dim = output.dims[1];

const scales = [];
const bytes = new Int8Array(examples.length * dim);
examples.forEach((_, row) => {
  let peak = 0;
  for (let d = 0; d < dim; d++) peak = Math.max(peak, Math.abs(output.data[row * dim + d]));
  const scale = peak / 127 || 1;
  scales.push(Number(scale.toPrecision(7)));
  for (let d = 0; d < dim; d++) bytes[row * dim + d] = Math.round(output.data[row * dim + d] / scale);
});

const file = {
  model: MODEL.id,
  pooling: MODEL.pooling,
  dim,
  examples,
  scales,
  vectors: Buffer.from(bytes.buffer).toString("base64"),
};

writeFileSync(new URL("../public/conductor-embeddings.json", import.meta.url), JSON.stringify(file));
console.log(`Embedded ${examples.length} example questions with ${MODEL.id}.`);
