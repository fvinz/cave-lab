import { ARCHIVIO } from "./content.js";

/* Abbina ogni voce di ARCHIVIO alle sue date concluse (per prefisso del
   titolo). Le voci senza date passate restano fuori; le altre si
   ordinano dalla più recente. Gli eventi conclusi che non appartengono
   a nessuna voce finiscono in `altri`. */
export function componiArchivio(conclusi, archivio = ARCHIVIO) {
  const presi = new Set();
  const voci = archivio
    .map((voce) => {
      const date = conclusi.filter((e) => e.title.startsWith(voce.prefisso));
      date.forEach((e) => presi.add(e));
      const ultima = date.reduce((max, e) => (e.iso > max ? e.iso : max), "");
      return { ...voce, date, ultima };
    })
    .filter((voce) => voce.date.length > 0)
    .sort((a, b) => b.ultima.localeCompare(a.ultima));
  const altri = conclusi.filter((e) => !presi.has(e));
  return { voci, altri };
}
