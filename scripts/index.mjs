import { createHash, createPublicKey, generateKeyPairSync, sign, verify } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ECOSYSTEMS = new Set(["npm"]);
const LINE_PATTERN = /^v(?:0|[1-9][0-9]*)$/;
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const PACK_ID = /^[a-z][a-z0-9-]*$/;
const MAX_PACKS = 4096;
const MAX_PACK_BYTES = 1024 * 1024;
const MAX_RELEASE_BYTES = 256 * 1024;

const hash = (text) => createHash("sha256").update(text).digest("hex");

function arg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

function readDir(abs, rel) {
  const st = fs.lstatSync(abs);
  if (!st.isDirectory()) throw new Error("Invalid directory: " + rel);
  return fs
    .readdirSync(abs)
    .filter((n) => n !== ".DS_Store")
    .sort();
}

function readJson(abs, rel, maxBytes) {
  const st = fs.lstatSync(abs);
  if (!st.isFile() || st.size > maxBytes)
    throw new Error("Invalid file: " + rel);
  const text = fs.readFileSync(abs, "utf8");
  return { text, data: JSON.parse(text) };
}

const root = path.resolve(arg("--dir", "."));
const checkOnly = process.argv.includes("--check");
const outFile = arg("--out", "index.json");
const release = arg("--release", "dev");
const commit = arg("--commit", "0".repeat(40));
const minEngineVersion = arg("--min-engine", "0.1.0");

const seenNames = new Set();
const packs = [];

for (const ecosystem of ECOSYSTEMS) {
  const ecoAbs = path.join(root, ecosystem);
  if (!fs.existsSync(ecoAbs)) continue;
  for (const item of readDir(ecoAbs, ecosystem)) {
    const pkgNames = item.startsWith("@")
      ? readDir(path.join(ecoAbs, item), `${ecosystem}/${item}`).map(
          (n) => `${item}/${n}`,
        )
      : [item];
    for (const pkg of pkgNames) {
      const pkgRel = `${ecosystem}/${pkg}`;
      for (const line of readDir(path.join(root, pkgRel), pkgRel)) {
        if (!LINE_PATTERN.test(line))
          throw new Error(`Invalid pack version line: ${pkgRel}/${line}`);
        if (packs.length >= MAX_PACKS) throw new Error("Too many packs");
        const relDir = `${pkgRel}/${line}`;
        const absDir = path.join(root, relDir);
        const children = readDir(absDir, relDir);
        for (const child of children) {
          if (!["pack.json", "releases", "docs"].includes(child))
            throw new Error(`Unexpected entry: ${relDir}/${child}`);
        }
        const packRel = `${relDir}/pack.json`;
        const { text: packText, data: pack } = readJson(
          path.join(absDir, "pack.json"),
          packRel,
          MAX_PACK_BYTES,
        );
        if (!pack || typeof pack !== "object" || Array.isArray(pack))
          throw new Error(`Invalid pack object: ${packRel}`);
        if (pack.format !== 1)
          throw new Error(`Unsupported pack format in ${packRel}`);
        if (!["framework", "library", "integration", "orm"].includes(pack.type))
          throw new Error(`Invalid pack type in ${packRel}`);
        if (typeof pack.name !== "string" || !PACK_ID.test(pack.name))
          throw new Error(`Invalid pack name in ${packRel}`);
        if (seenNames.has(pack.name))
          throw new Error(`Duplicate pack name: ${pack.name}`);
        seenNames.add(pack.name);
        if (pack.dependency !== pkg)
          throw new Error(`Dependency mismatch in ${packRel}: ${pack.dependency}`);
        const verMatch = typeof pack.version === "string" && SEMVER.exec(pack.version);
        if (!verMatch) throw new Error(`Invalid semver in ${packRel}: ${pack.version}`);
        const expectedLine = `v${verMatch[1]}`;
        if (expectedLine !== line)
          throw new Error(`Major line mismatch in ${relDir}: expected ${expectedLine}`);
        if (pack.verifiedReleases !== undefined)
          throw new Error(`Move verifiedReleases to releases/ in ${relDir}`);

        const fileHashes = { [packRel]: hash(packText) };
        const releases = [];
        if (children.includes("releases")) {
          const relsRel = `${relDir}/releases`;
          const relsAbs = path.join(absDir, "releases");
          for (const file of readDir(relsAbs, relsRel)) {
            if (!file.endsWith(".json"))
              throw new Error(`Invalid release file: ${relsRel}/${file}`);
            const fRel = `${relsRel}/${file}`;
            const { text, data } = readJson(
              path.join(relsAbs, file),
              fRel,
              MAX_RELEASE_BYTES,
            );
            if (!data || typeof data !== "object" || `${data.version}.json` !== file)
              throw new Error(`Release version mismatch: ${fRel}`);
            if (data.version === pack.version)
              throw new Error(`Release duplicates primary version: ${fRel}`);
            fileHashes[fRel] = hash(text);
            releases.push(data.version);
          }
        }

        const sortedFiles = Object.fromEntries(
          Object.entries(fileHashes).sort(([a], [b]) => (a < b ? -1 : 1)),
        );
        packs.push({
          name: pack.name,
          ecosystem,
          dependency: pack.dependency,
          line,
          version: pack.version,
          releases: releases.sort(),
          requires: pack.requires ?? {},
          pathExtensions: [...(pack.files?.pathExtensions ?? [])].sort(),
          documents: pack.manifest?.document ? [pack.manifest.document.file] : [],
          path: relDir,
          files: sortedFiles,
        });
      }
    }
  }
}

packs.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

const index = {
  indexFormat: 1,
  packFormat: 1,
  minEngineVersion,
  release,
  commit,
  packs,
};

const json = JSON.stringify(index, null, 2) + "\n";

const keygenDir = arg("--keygen", "");
if (keygenDir) {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519", {
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });
  fs.mkdirSync(keygenDir, { recursive: true });
  const pubPath = path.join(keygenDir, "packs-ed25519.pub.pem");
  const privPath = path.join(keygenDir, "packs-ed25519.key.pem");
  fs.writeFileSync(pubPath, publicKey, { mode: 0o644 });
  fs.writeFileSync(privPath, privateKey, { mode: 0o600 });
  process.stdout.write(`Generated Ed25519 keypair:\n  public:  ${pubPath}\n  private: ${privPath}\n`);
  process.exit(0);
}

function readPem(flagName, envName) {
  const raw = arg(flagName, "") || process.env[envName] || "";
  if (!raw) return "";
  if (raw.includes("-----BEGIN ")) return raw;
  return fs.readFileSync(raw, "utf8");
}

if (checkOnly) {
  process.stdout.write(`Validated ${packs.length} packs.\n`);
  const verifyPem = readPem("--verify-key", "PACKS_VERIFY_KEY");
  if (verifyPem) {
    const idxText = fs.readFileSync(outFile, "utf8");
    const sigText = fs.readFileSync(outFile + ".sig", "utf8").trim();
    const ok = verify(
      null,
      Buffer.from(idxText, "utf8"),
      createPublicKey(verifyPem),
      Buffer.from(sigText, "base64"),
    );
    if (!ok) throw new Error(`Ed25519 signature verification failed for ${outFile}`);
    process.stdout.write(`Verified Ed25519 signature: ${outFile}.sig\n`);
  }
} else {
  fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
  fs.writeFileSync(outFile, json);
  process.stdout.write(`${outFile} (${packs.length} packs, sha256=${hash(json)})\n`);
  const signPem = readPem("--sign-key", "PACKS_SIGNING_KEY");
  if (signPem) {
    const sig = sign(null, Buffer.from(json, "utf8"), signPem).toString("base64") + "\n";
    fs.writeFileSync(outFile + ".sig", sig);
    process.stdout.write(`Signed ${outFile}.sig (Ed25519)\n`);
  }
}
