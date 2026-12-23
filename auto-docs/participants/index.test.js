// Executar: node --test participants/index.test.js
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { normalizeOrder, toMarkdown, writeFile } = require("./index.js");

const md = (fetchedAt, data) =>
  toMarkdown({ title: "T", source: "S", fetchedAt, data: normalizeOrder(data) });

test("a data da coleta só muda quando os dados mudam", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "participants-"));
  t.after(() => fs.rm(dir, { recursive: true }));
  const file = path.join(dir, "sub", "a.md");
  const first = md("2026-01-01", { roles: ["a", "b"], Flags: { x: ["1"], y: ["2"] } });

  await writeFile(file, first);
  await writeFile(file, md("2026-01-02", { roles: ["b", "a"], Flags: { y: ["2"], x: ["1"] } }));
  assert.equal(await fs.readFile(file, "utf8"), first);

  const changed = md("2026-01-03", { roles: ["a", "c"] });
  await writeFile(file, changed);
  assert.equal(await fs.readFile(file, "utf8"), changed);
});
