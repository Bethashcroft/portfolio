import { env, pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";

env.allowLocalModels = false;

let extractor = null;
let pooling = null;
let exampleVectors = new Float32Array(0);
let owners = [];
let intentCount = 0;
let dim = 0;
let loading = null;

const normalise = (vector) => {
  let norm = 0;
  for (let d = 0; d < vector.length; d++) norm += vector[d] * vector[d];
  norm = Math.sqrt(norm) || 1;
  for (let d = 0; d < vector.length; d++) vector[d] /= norm;
  return vector;
};

const embed = async (texts) => {
  const out = await extractor(texts, { pooling, normalize: true });
  const size = out.dims[out.dims.length - 1];
  return texts.map((_, i) => out.data.slice(i * size, (i + 1) * size));
};

const loadPrecomputed = async (model) => {
  try {
    const response = await fetch("/conductor-embeddings.json");
    if (!response.ok) return new Map();
    const file = await response.json();
    if (file.model !== model.id || file.pooling !== model.pooling) return new Map();
    const raw = atob(file.vectors);
    const bytes = new Int8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    const vectors = new Map();
    file.examples.forEach((text, row) => {
      const vector = new Float32Array(file.dim);
      for (let d = 0; d < file.dim; d++) vector[d] = bytes[row * file.dim + d] * file.scales[row];
      vectors.set(text, normalise(vector));
    });
    return vectors;
  } catch {
    return new Map();
  }
};

const load = async (examples, exampleOwners, intents, model) => {
  pooling = model.pooling;
  const [pipe, known] = await Promise.all([
    pipeline("feature-extraction", model.id, {
      dtype: "q8",
      progress_callback: (info) => {
        if (info.status === "progress_total") self.postMessage({ type: "progress", value: info.progress });
      },
    }),
    loadPrecomputed(model),
  ]);
  extractor = pipe;
  const missing = examples.filter((text) => !known.has(text));
  if (missing.length) {
    const vectors = await embed(missing);
    missing.forEach((text, i) => known.set(text, vectors[i]));
  }
  dim = known.get(examples[0]).length;
  exampleVectors = new Float32Array(examples.length * dim);
  examples.forEach((text, i) => exampleVectors.set(known.get(text), i * dim));
  owners = exampleOwners;
  intentCount = intents;
  self.postMessage({ type: "ready" });
};

const ask = async (id, text) => {
  const [query] = await embed([text]);
  const similarities = new Array(intentCount).fill(-1);
  for (let e = 0; e < owners.length; e++) {
    let score = 0;
    const offset = e * dim;
    for (let d = 0; d < dim; d++) score += query[d] * exampleVectors[offset + d];
    if (score > similarities[owners[e]]) similarities[owners[e]] = score;
  }
  self.postMessage({ type: "answer", id, similarities });
};

self.addEventListener("message", (event) => {
  const message = event.data;
  if (message.type === "load") {
    loading ??= load(message.examples, message.owners, message.intents, message.model).catch((error) => {
      loading = null;
      self.postMessage({ type: "error", message: error instanceof Error ? error.message : String(error) });
    });
    return;
  }
  ask(message.id, message.text).catch(() => self.postMessage({ type: "failed", id: message.id }));
});
