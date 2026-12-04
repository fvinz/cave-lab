import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Icon from "./Icon.jsx";
import ClipMuta from "./ClipMuta.jsx";
import { SOCIAL } from "../content.js";
import { componiArchivio } from "../archivio.js";

const VISIBILI = 6;

/* 2 colonne di foto su telefono, 3 da 640px in su */
const MQ_LARGO = "(min-width: 640px)";
function useColonne() {
  const [n, setN] = useState(() => (window.matchMedia(MQ_LARGO).matches ? 3 : 2));
  useEffect(() => {
    const mq = window.matchMedia(MQ_LARGO);
    const cambia = () => setN(mq.matches ? 3 : 2);
    mq.addEventListener("change", cambia);
    return () => mq.removeEventListener("change", cambia);
  }, []);
  return n;
}

/* Mosaico: ogni foto va nella colonna più corta, così le colonne
   finiscono pari qualunque siano le proporzioni (le colonne CSS,
   con poche foto, lasciavano vuota l'ultima). */
function inColonne(media, n) {
  const colonne = Array.from({ length: n }, () => ({ altezza: 0, media: [] }));
  for (const m of media) {
    const corta = colonne.reduce((a, b) => (b.altezza < a.altezza ? b : a));
    corta.media.push(m);
    corta.altezza += m.h / m.w;
  }
  return colonne.map((c) => c.media);
}

/* "Pe' Fratte: Monte Lupone" → "Monte Lupone" */
function nomeData(evento, prefisso) {
  const testa = prefisso + ": ";
  return evento.title.startsWith(testa) ? evento.title.slice(testa.length) : evento.title;
}

function Foto({ f }) {
  return (
    <picture>
      <source srcSet={f.src.replace(/\.jpg$/, ".webp")} type="image/webp" />
      <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
    </picture>
  );
}

function Pannello({ voce, idTab, idPannello, subito }) {
  const [aperta, setAperta] = useState(false);
  const idGriglia = useId();
  const pannello = useRef(null);
  const colonne = useColonne();

  const media = [
    ...(voce.video ? [{ ...voce.video, tipo: "video" }] : []),
    ...voce.foto.map((f) => ({ ...f, tipo: "foto" })),
  ];
  const nascosti = media.length - VISIBILI;
  const mostrati = aperta ? media : media.slice(0, VISIBILI);

  /* cambiando voce o aprendo le foto la pagina cambia altezza: i
     trigger dello scroll più in basso vanno ricalcolati */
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
      <div className="archivio-testo">
        {voce.periodo && <p className="archivio-periodo">{voce.periodo}</p>}
        <h4 className="archivio-nome">{voce.nome}</h4>
        <p className="archivio-racconto">{voce.racconto}</p>

        {voce.date.length > 1 && (
          <ul className="lab-archivio-list">
            {voce.date.map((evento) => (
              <li key={evento.iso + evento.title}>
                <span className="lab-archivio-date">{evento.date}</span>
                <span className="lab-archivio-name">
                  <Icon name="check" className="lab-spunta" />
                  {nomeData(evento, voce.prefisso)}
                </span>
              </li>
            ))}
          </ul>
        )}

        {voce.link && (
          <a href={voce.link.href} className="link-inline archivio-link">
            {voce.link.label}
            <Icon name="arrowRight" />
          </a>
        )}
      </div>

      <div className="archivio-foto-wrap">
        <div className="archivio-foto" id={idGriglia}>
          {inColonne(mostrati, colonne).map((colonna, i) => (
            <div className="archivio-colonna" key={i}>
              {colonna.map((m) => (
                <figure key={m.src} className="archivio-media">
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
    </div>
  );
}

/* Archivio degli esperimenti conclusi: un menu per esperimento (tab,
   con le frecce da tastiera) e, per la voce scelta, racconto, date e
   foto vere. Sostituisce la vecchia galleria Instagram. */
export default function Archivio({ conclusi }) {
  const { voci, altri } = componiArchivio(conclusi);
  const [attiva, setAttiva] = useState(0);
  const tabs = useRef([]);
  const scelto = useRef(false);
  const menu = useRef(null);
  const base = useId();

  /* su telefono il menu scorre di lato: la voce scelta torna in vista */
  useEffect(() => {
    const m = menu.current;
    const t = tabs.current[attiva];
    if (!scelto.current || !m || !t) return;
    const riduci = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.scrollTo({ left: t.offsetLeft - (m.clientWidth - t.offsetWidth) / 2, behavior: riduci ? "auto" : "smooth" });
  }, [attiva]);

  if (voci.length === 0 && altri.length === 0) return null;

  const scegli = (i) => {
    const n = (i + voci.length) % voci.length;
    scelto.current = true;
    setAttiva(n);
    tabs.current[n]?.focus();
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); scegli(attiva + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); scegli(attiva - 1); }
    else if (e.key === "Home") { e.preventDefault(); scegli(0); }
    else if (e.key === "End") { e.preventDefault(); scegli(voci.length - 1); }
  };

  const voce = voci[attiva];

  return (
    <div className="lab-archivio" data-reveal>
      <h3 className="lab-archivio-title" id={base + "titolo"}>Esperimenti conclusi</h3>

      {voci.length > 0 && (
        <>
          <div className="archivio-menu" ref={menu} role="tablist" aria-labelledby={base + "titolo"} onKeyDown={onKeyDown}>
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
                className="archivio-tab"
                onClick={() => { scelto.current = true; setAttiva(i); }}
              >
                {v.nome}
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
        <a href={SOCIAL.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <Icon name="instagram" />
          Segui {SOCIAL.instagramHandle}
        </a>
      </p>
    </div>
  );
}
