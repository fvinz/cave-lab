import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Icon from "./Icon.jsx";
import ClipMuta from "./ClipMuta.jsx";
import { SOCIAL } from "../content.js";
import { componiArchivio } from "../archivio.js";

const VISIBILI = 6;
const webp = (src) => src.replace(/\.jpg$/, ".webp");

/* Quanto "larga" vogliamo una riga di foto, in somme di proporzioni
   (larghezza/altezza): più stretto lo schermo, meno foto per riga. */
const MISURE = [
  ["(min-width: 1000px)", 3.6],
  ["(min-width: 640px)", 2.8],
];
const rigaPer = () => MISURE.find(([mq]) => window.matchMedia(mq).matches)?.[1] ?? 1.7;
function useRiga() {
  const [r, setR] = useState(rigaPer);
  useEffect(() => {
    const mqs = MISURE.map(([mq]) => window.matchMedia(mq));
    const cambia = () => setR(rigaPer());
    mqs.forEach((mq) => mq.addEventListener("change", cambia));
    return () => mqs.forEach((mq) => mq.removeEventListener("change", cambia));
  }, []);
  return r;
}

/* Mosaico a righe giustificate: le foto restano in ordine e intere,
   ogni riga riempie tutta la larghezza (in CSS ogni foto cresce in
   proporzione al suo rapporto larghezza/altezza, così nella riga hanno
   tutte la stessa altezza). Qui si sceglie solo dove andare a capo:
   il numero di righe viene dalla larghezza voluta, e i tagli sono
   quelli che rendono le righe il più possibile simili tra loro. */
function inRighe(media, larghezza) {
  const a = media.map((m) => m.w / m.h);
  const totale = a.reduce((x, y) => x + y, 0);
  const k = Math.min(media.length, Math.max(1, Math.round(totale / larghezza)));
  const media_k = totale / k;
  const n = a.length;
  /* costo[i][r] = miglior costo per sistemare le foto da i in poi in r righe */
  const costo = Array.from({ length: n + 1 }, () => Array(k + 1).fill(Infinity));
  const taglio = Array.from({ length: n + 1 }, () => Array(k + 1).fill(n));
  costo[n][0] = 0;
  for (let r = 1; r <= k; r++) {
    for (let i = n - 1; i >= 0; i--) {
      let somma = 0;
      for (let j = i; j < n; j++) {
        somma += a[j];
        const resto = costo[j + 1][r - 1];
        if (resto === Infinity) continue;
        const c = (somma - media_k) ** 2 + resto;
        if (c < costo[i][r]) { costo[i][r] = c; taglio[i][r] = j + 1; }
      }
    }
  }
  const righe = [];
  for (let i = 0, r = k; r > 0; r--) {
    const fine = taglio[i][r];
    righe.push(media.slice(i, fine));
    i = fine;
  }
  return righe;
}

/* Una riga con poche foto (l'ultima, o un gruppo piccolo) non si
   gonfia a tutta larghezza: resta all'altezza delle altre. */
function stileRiga(riga, larghezza) {
  const somma = riga.reduce((x, m) => x + m.w / m.h, 0);
  return somma < larghezza * 0.6 ? { maxWidth: `${(somma / larghezza) * 100}%` } : undefined;
}

/* "Pe' Fratte: Monte Lupone" → "Monte Lupone" */
function nomeData(evento, prefisso) {
  const testa = prefisso + ": ";
  return evento.title.startsWith(testa) ? evento.title.slice(testa.length) : evento.title;
}
/* "Domenica 29 novembre" → "29 novembre" */
const giorno = (date) => date.replace(/^\p{L}+\s+(?=\d)/u, "");

/* Passando sulla tessera, le prime foto della voce partono già: al
   clic il pannello si apre pieno, non a riquadri vuoti. */
const precaricate = new Set();
function precarica(voce) {
  if (precaricate.has(voce.id)) return;
  precaricate.add(voce.id);
  [voce.video?.poster, ...voce.foto.slice(0, VISIBILI).map((f) => webp(f.src))]
    .filter(Boolean)
    .forEach((src) => { new Image().src = src; });
}

function Foto({ f }) {
  return (
    <picture>
      <source srcSet={webp(f.src)} type="image/webp" />
      <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
    </picture>
  );
}

function Pannello({ voce, idTab, idPannello, subito }) {
  const [aperta, setAperta] = useState(false);
  const idGriglia = useId();
  const pannello = useRef(null);
  const larghezza = useRiga();

  const media = [
    ...(voce.video ? [{ ...voce.video, tipo: "video" }] : []),
    ...voce.foto.map((f) => ({ ...f, tipo: "foto" })),
  ];
  const nascosti = media.length - VISIBILI;
  /* le prime righe non cambiano aprendo le altre foto: si impaginano
     a parte e le nuove si aggiungono sotto, senza rimescolare */
  const righe = [
    ...inRighe(media.slice(0, VISIBILI), larghezza),
    ...(aperta && nascosti > 0 ? inRighe(media.slice(VISIBILI), larghezza) : []),
  ];

  /* aprendo le foto la pagina cambia altezza: i trigger dello scroll
     più in basso vanno ricalcolati */
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [aperta]);

  /* le date si spuntano una alla volta, lo stesso gesto del quaderno:
     la prima voce quando arriva sullo schermo, le altre appena scelte.
     Con prefers-reduced-motion sono già spuntate. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(pannello);
        const tl = gsap.timeline(
          subito ? {} : { scrollTrigger: { trigger: pannello.current, start: "top 75%" } }
        );
        if (subito) {
          tl.fromTo(pannello.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
        }
        tl.fromTo(
          q(".lab-spunta"),
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power2.out", stagger: 0.07 },
          subito ? 0.15 : 0
        );
      });
    },
    { scope: pannello }
  );

  return (
    <div className="archivio-pannello" role="tabpanel" id={idPannello} aria-labelledby={idTab} ref={pannello}>
      <div className="archivio-testa">
        <div className="archivio-testo">
          <h4 className="archivio-nome">{voce.nome}</h4>
          {voce.periodo && <p className="archivio-periodo">{voce.periodo}</p>}
          <p className="archivio-racconto">{voce.racconto}</p>
        </div>
        {voce.link && (
          <a href={voce.link.href} className="btn btn-ghost archivio-link">
            {voce.link.label}
            <Icon name="arrowRight" />
          </a>
        )}
      </div>

      {voce.date.length > 1 && (
        <ul className="archivio-registro" aria-label={`Le ${voce.unita ?? "date"} di ${voce.nome}`}>
          {voce.date.map((evento) => (
            <li key={evento.iso + evento.title}>
              <Icon name="check" className="lab-spunta" />
              <span className="archivio-registro-data">{giorno(evento.date)}</span>
              <span className="archivio-registro-nome">{nomeData(evento, voce.prefisso)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="archivio-foto" id={idGriglia}>
        {righe.map((riga) => (
          <div className="archivio-riga" key={riga[0].src} style={stileRiga(riga, larghezza)}>
            {riga.map((m) => (
              <figure key={m.src} className="archivio-media" style={{ "--a": m.w / m.h }}>
                {m.tipo === "video" ? <ClipMuta v={m} /> : <Foto f={m} />}
              </figure>
            ))}
          </div>
        ))}
      </div>
      {nascosti > 0 && (
        <button
          type="button"
          className="btn btn-ghost archivio-altre"
          aria-expanded={aperta}
          aria-controls={idGriglia}
          onClick={() => setAperta((a) => !a)}
        >
          {aperta ? "Mostra meno foto" : `Vedi tutte le ${media.length} foto`}
        </button>
      )}
    </div>
  );
}

/* Archivio degli esperimenti conclusi: le tessere in alto sono il menu
   (tab, con le frecce da tastiera), ognuna con la sua foto e il suo
   simbolo da tavola periodica; sotto, il pannello della voce scelta
   con racconto, date e foto vere. Sostituisce la galleria Instagram. */
export default function Archivio({ conclusi }) {
  const { voci, altri } = componiArchivio(conclusi);
  const [attiva, setAttiva] = useState(0);
  const tabs = useRef([]);
  const scelto = useRef(false);
  const base = useId();

  if (voci.length === 0 && altri.length === 0) return null;

  const scegli = (i, focus) => {
    const n = (i + voci.length) % voci.length;
    scelto.current = true;
    setAttiva(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKeyDown = (e) => {
    const vai = { ArrowRight: attiva + 1, ArrowDown: attiva + 1, ArrowLeft: attiva - 1, ArrowUp: attiva - 1, Home: 0, End: voci.length - 1 }[e.key];
    if (vai === undefined) return;
    e.preventDefault();
    scegli(vai, true);
  };

  const voce = voci[attiva];

  return (
    <div className="lab-archivio" data-reveal>
      <div className="archivio-intro">
        <h3 className="archivio-titolo" id={base + "titolo"}>Esperimenti conclusi</h3>
        <p className="archivio-sottotitolo">Scegli un esperimento e guarda com'è andata.</p>
      </div>

      {voci.length > 0 && (
        <>
          <div className="archivio-menu" role="tablist" aria-labelledby={base + "titolo"} onKeyDown={onKeyDown}>
            {voci.map((v, i) => (
              <button
                key={v.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={base + "tab-" + v.id}
                aria-selected={i === attiva}
                aria-controls={base + "pannello-" + v.id}
                tabIndex={i === attiva ? 0 : -1}
                className="archivio-tessera"
                onClick={() => scegli(i)}
                onPointerEnter={() => precarica(v)}
                onFocus={() => precarica(v)}
              >
                {v.copertina && (
                  <picture className="archivio-tessera-foto" aria-hidden="true">
                    <source srcSet={webp(v.copertina)} type="image/webp" />
                    <img src={v.copertina} alt="" width="640" height="480" loading="lazy" decoding="async" />
                  </picture>
                )}
                <span className="archivio-simbolo" aria-hidden="true">{v.simbolo}</span>
                {v.unita && v.date.length > 1 && (
                  <span className="archivio-conta">{v.date.length} {v.unita}</span>
                )}
                <span className="archivio-tessera-testo">
                  <span className="archivio-tessera-nome">{v.nome}</span>
                  {v.periodo && <span className="archivio-tessera-periodo">{v.periodo}</span>}
                </span>
              </button>
            ))}
          </div>

          <Pannello
            key={voce.id}
            voce={voce}
            idTab={base + "tab-" + voce.id}
            idPannello={base + "pannello-" + voce.id}
            subito={scelto.current}
          />
        </>
      )}

      {altri.length > 0 && (
        <ul className="lab-archivio-list archivio-altri">
          {altri.map((evento) => (
            <li key={evento.iso + evento.title}>
              <span className="lab-archivio-date">{evento.date}</span>
              <span className="lab-archivio-name">
                <Icon name="check" className="lab-spunta" />
                {evento.title}
              </span>
            </li>
          ))}
        </ul>
      )}

      <p className="archivio-social">
        Il resto, giorno per giorno, è su Instagram.
        <a href={SOCIAL.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-inline archivio-social-link">
          <Icon name="instagram" />
          Segui {SOCIAL.instagramHandle}
        </a>
      </p>
    </div>
  );
}
