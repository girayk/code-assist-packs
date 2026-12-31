import { createHash, sign, verify } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const format = (value) => JSON.stringify(value) + "\n";
const semver =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-(?:\d*[a-zA-Z-][0-9a-zA-Z-]*|0|[1-9]\d*)(?:\.(?:\d*[a-zA-Z-][0-9a-zA-Z-]*|0|[1-9]\d*))*)?$/;

function sequence(tag) {
  const parts = /^catalog-(\d{4})\.(\d{2})\.(\d{2})\.(0|[1-9]\d{0,9})$/.exec(
    tag,
  );
  if (!parts) throw Error("Invalid catalog tag");
  return [parts.slice(1, 4).join(""), BigInt(parts[4])];
}

export function compatibility(metadata, id) {
  if (
    !metadata.lines ||
    Array.isArray(metadata.lines) ||
    typeof metadata.lines !== "object"
  )
    throw Error("Invalid compatibility map");
  const data = Object.hasOwn(metadata.lines, id)
    ? metadata.lines[id]
    : metadata.baseline;
  if (
    !data ||
    !semver.test(data.minEngineVersion) ||
    data.packFormat !== 1 ||
    Object.keys(data).length !== 2
  )
    throw Error("Missing or invalid compatibility for " + id);
  return data;
}

export function buildRevisionIndex(
  currentTree,
  prior,
  release,
  commit,
  metadata,
) {
  const [date, serial] = sequence(release);
  if (!/^[a-f0-9]{40}$/.test(commit)) throw Error("Invalid source commit");
  if (prior) {
    const [oldDate, oldSerial] = sequence(prior.release);
    if (date < oldDate || (date === oldDate && serial <= oldSerial))
      throw Error("Expected newer catalog");
    if (prior.indexFormat !== 2) throw Error("Invalid prior index");
  }
  const packs = [...(prior?.packs ?? [])];
  const latest = new Map();
  for (const entry of packs) {
    if (
      entry.id !== entry.path ||
      entry.packVersion !== next(latest.get(entry.id))
    )
      throw Error("Conflicting revision identity: " + entry.id);
    latest.set(entry.id, entry);
  }
  const ids = new Set();
  for (const entry of currentTree) {
    const id = entry.path;
    if (ids.has(id)) throw Error("Duplicate line " + id);
    ids.add(id);
    const previous = latest.get(id);
    const candidate = {
      ...entry,
      id,
      ...compatibility(metadata, id),
      packVersion: next(previous),
      commit,
    };
    if (previous && isDeepStrictEqual(previous.files, entry.files)) {
      if (
        !isDeepStrictEqual(
          {
            ...candidate,
            packVersion: previous.packVersion,
            commit: previous.commit,
          },
          previous,
        )
      )
        throw Error("Metadata changed for unchanged payload: " + id);
      continue;
    }
    packs.push(candidate);
  }
  for (const id of [...latest.keys(), ...Object.keys(metadata.lines)])
    if (!ids.has(id)) throw Error("Missing pack line " + id);
  return { indexFormat: 2, release, commit, packs };
}

function next(previous) {
  return previous
    ? "1.0." + (Number(previous.packVersion.split(".")[2]) + 1)
    : "1.0.0";
}

// Older revisions remain selectable. Reserve retired IDs even after removal.
export function checkRules(active, previous) {
  const history = { ...active };
  for (const [id, identity] of Object.entries(previous)) {
    if (!Object.hasOwn(active, id)) history[id] = null;
    else if (!identity || !isDeepStrictEqual(active[id], identity))
      throw Error("Retired or reassigned rule: " + id);
  }
  return history;
}

export function seal(index, history, key) {
  if (key.asymmetricKeyType !== "ed25519") throw Error("Expected Ed25519 key");
  const signature = (data) =>
    sign(null, Buffer.from(data), key).toString("base64");
  const bytes = format(index);
  const payload = JSON.stringify({
    release: index.release,
    commit: index.commit,
    indexSha256: hash(bytes),
  });
  const state = format({ indexSha256: hash(bytes), history });
  return {
    "channel.json": format({ payload, signature: signature(payload) }),
    "index.json": bytes,
    "index.json.sig": signature(bytes),
    "rules.json": state,
    "rules.json.sig": signature(state),
  };
}

export function verifySnapshot(snapshot, key) {
  const { payload, signature } = JSON.parse(snapshot["channel.json"]);
  function check(bytes, sig) {
    if (
      key.asymmetricKeyType !== "ed25519" ||
      !verify(null, Buffer.from(bytes), key, Buffer.from(sig, "base64"))
    )
      throw Error("Invalid catalog signature");
  }
  check(payload, signature);
  const indexText = snapshot["index.json"];
  check(indexText, snapshot["index.json.sig"]);
  check(snapshot["rules.json"], snapshot["rules.json.sig"]);
  const pointer = JSON.parse(payload),
    index = JSON.parse(indexText),
    state = JSON.parse(snapshot["rules.json"]);
  if (
    pointer.release !== index.release ||
    pointer.commit !== index.commit ||
    pointer.indexSha256 !== hash(indexText) ||
    state.indexSha256 !== pointer.indexSha256
  )
    throw Error("Catalog state mismatch");
  return { index, history: state.history };
}
