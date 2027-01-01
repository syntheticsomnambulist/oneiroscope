"use strict";

// One invocation per process. The module receives no WASI, filesystem,
// environment, or network imports. The host supplies a scoped snapshot.
const fs = require("node:fs");

function fail(message) {
  throw new Error(message);
}

function execute(request) {
  const allowed = new Set(request.grants ?? []);
  const bytes = Buffer.from(request.module, "base64");
  if (bytes.length > 8 * 1024 * 1024) fail("Module exceeds size limit");
  if (!Array.isArray(request.records) || request.records.length > 10000) {
    fail("Invalid record snapshot");
  }
  const assets = request.assets ?? [];
  if (!Array.isArray(assets) || assets.length > 10000) {
    fail("Invalid asset snapshot");
  }
  const board = request.board ?? [];
  if (!Array.isArray(board) || board.length > 10000) {
    fail("Invalid board snapshot");
  }
  const timeoutMs = Number.isFinite(request.timeout_ms) && request.timeout_ms > 0 ? Math.min(request.timeout_ms, 10000) : 2000;
  const startedAt = Date.now();
  const proposedRecords = [];
  let instance = null;
  function checkBudget() {
    if (Date.now() - startedAt > timeoutMs) fail("Execution time limit exceeded");
  }
  const module = new WebAssembly.Module(bytes);
  const imports = WebAssembly.Module.imports(module);
  const host = {
    somniscape_records_count() {
      checkBudget();
      if (!allowed.has("records.read")) fail("Missing records.read grant");
      return request.records.length;
    },
    sleepover_records_count() {
      checkBudget();
      if (!allowed.has("records.read")) fail("Missing records.read grant");
      return request.records.length;
    },
    sleepover_assets_count() {
      checkBudget();
      if (!allowed.has("assets.read")) fail("Missing assets.read grant");
      return assets.length;
    },
    sleepover_board_count() {
      checkBudget();
      if (!allowed.has("board.read")) fail("Missing board.read grant");
      return board.length;
    },
    sleepover_read_records(ptr, cap) {
      checkBudget();
      if (!allowed.has("records.read")) fail("Missing records.read grant");
      if (!instance?.exports?.memory) fail("Missing Wasm memory export");
      const encoded = Buffer.from(JSON.stringify(request.records), "utf8");
      if (encoded.length > cap) return -1;
      new Uint8Array(instance.exports.memory.buffer, ptr, encoded.length).set(encoded);
      return encoded.length;
    },
    sleepover_propose_record(ptr, len) {
      checkBudget();
      if (!allowed.has("records.write")) fail("Missing records.write grant");
      if (!instance?.exports?.memory) fail("Missing Wasm memory export");
      if (len < 0 || len > 65536) fail("Proposal exceeds size limit");
      const slice = new Uint8Array(instance.exports.memory.buffer, ptr, len);
      const proposal = JSON.parse(Buffer.from(slice).toString("utf8"));
      proposedRecords.push({
        collection: String(proposal.collection ?? ""),
        name: String(proposal.name ?? ""),
        value: String(proposal.value ?? ""),
        base_revision: Number(proposal.base_revision ?? 0),
      });
      return proposedRecords.length;
    },
  };
  for (const entry of imports) {
    if (entry.module !== "env" || entry.kind !== "function" ||
        !Object.hasOwn(host, entry.name)) {
      fail(`Unsupported import: ${entry.module}.${entry.name}`);
    }
  }
  instance = new WebAssembly.Instance(module, { env: host });
  instance.exports.__wasm_call_ctors?.();
  if (typeof instance.exports.dream_action !== "function") fail("Missing dream_action export");
  const value = instance.exports.dream_action();
  checkBudget();
  if (typeof value !== "number" || !Number.isSafeInteger(value)) {
    fail("Invalid action result");
  }
  const out = { ok: true, value };
  if (proposedRecords.length > 0) out.proposed_records = proposedRecords;
  return out;
}

try {
  const input = fs.readFileSync(0, "utf8");
  if (Buffer.byteLength(input) > 12 * 1024 * 1024) fail("Request exceeds size limit");
  const result = execute(JSON.parse(input));
  process.stdout.write(JSON.stringify(result) + "\n");
} catch (error) {
  process.stdout.write(JSON.stringify({ ok: false, error: String(error.message ?? error) }) + "\n");
  process.exitCode = 1;
}
