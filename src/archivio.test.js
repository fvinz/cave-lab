import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ARCHIVIO } from "./content.js";
import { componiArchivio } from "./archivio.js";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));

const ev = (iso, title) => ({ iso, date: iso, title });

test("ogni voce prende le sue date per prefisso, la più recente per prima", () => {
  const conclusi = [
    ev("2026-11-14", "Pe' Fratte: Monte Lupone"),
    ev("2026-10-10", "In Vino Veritas"),
    ev("2026-08-18", "Cinema sotto le stelle: Il sorpasso"),
    ev("2026-07-14", "Cinema sotto le stelle: Isola delle Rose"),
    ev("2026-06-14", "Cave League 2026"),
  ];
  const { voci, altri } = componiArchivio(conclusi);
  assert.deepEqual(voci.map((v) => v.id), ["pe-fratte", "in-vino-veritas", "cinema", "cave-league"]);
  assert.equal(voci.find((v) => v.id === "cinema").date.length, 2);
  assert.deepEqual(altri, []);
});

test("senza date concluse la voce non compare; gli eventi senza voce vanno in altri", () => {
  const extra = ev("2026-05-01", "Festa di primavera");
  const { voci, altri } = componiArchivio([ev("2026-10-10", "In Vino Veritas"), extra]);
  assert.deepEqual(voci.map((v) => v.id), ["in-vino-veritas"]);
  assert.deepEqual(altri, [extra]);
});

test("l'ordine non dipende dall'ordine degli eventi in ingresso", () => {
  const { voci } = componiArchivio([
    ev("2026-06-14", "Cave League 2026"),
    ev("2026-09-19", "Pe' Fratte: Monte Scalambra"),
    ev("2026-11-14", "Pe' Fratte: Monte Lupone"),
    ev("2026-10-10", "In Vino Veritas"),
  ]);
  assert.deepEqual(voci.map((v) => v.id), ["pe-fratte", "in-vino-veritas", "cave-league"]);
});

test("ogni foto dell'archivio esiste, con il .webp accanto e le misure", () => {
  for (const voce of ARCHIVIO) {
    const media = [...voce.foto, ...(voce.video ? [voce.video] : [])];
    for (const m of media) {
      assert.ok(existsSync(PUBLIC + m.src), `manca ${m.src}`);
      assert.ok(m.w > 0 && m.h > 0 && m.alt, `misure o alt mancanti in ${m.src}`);
      if (m.src.endsWith(".jpg")) assert.ok(existsSync(PUBLIC + m.src.replace(/\.jpg$/, ".webp")), `manca il webp di ${m.src}`);
    }
    if (voce.copertina) {
      assert.ok(existsSync(PUBLIC + voce.copertina), `manca la copertina di ${voce.id}`);
      assert.ok(existsSync(PUBLIC + voce.copertina.replace(/\.jpg$/, ".webp")), `manca il webp della copertina di ${voce.id}`);
    }
    if (voce.video) assert.ok(existsSync(PUBLIC + voce.video.poster), `manca il poster di ${voce.id}`);
  }
});
