import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Archivio from "./Archivio.jsx";
import useReveal from "../hooks/useReveal.js";
import { COMMUNITY, EVENTI } from "../content.js";
import { isInArrivo } from "../date.js";

const GRUPPI = Object.fromEntries(COMMUNITY.gruppi.map((g) => [g.symbol, g]));

/* Il quaderno che si scrive: scorrendo, la spina della timeline si
   traccia verso il basso e accende il numero di ogni esperimento quando
   lo raggiunge. Con prefers-reduced-motion la spina è già tracciata e
   i numeri accesi. (Le spunte dell'archivio vivono in Archivio.jsx.) */
function useQuaderno(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(scope);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = q(".lab-timeline")[0];
        if (timeline) {
          /* la punta della spina e l'accensione dei numeri seguono la
             stessa linea dello schermo (62%), così si incontrano */
          timeline.classList.add("is-viva");
          gsap.fromTo(timeline, { "--filo": 0 }, {
            "--filo": 1, ease: "none",
            scrollTrigger: { trigger: timeline, start: "top 62%", end: "bottom 62%", scrub: 0.4 },
          });
          q(".lab-step").forEach((step) => {
            ScrollTrigger.create({ trigger: step, start: "top 62%", toggleClass: "is-acceso" });
          });
        }

        return () => timeline?.classList.remove("is-viva");
      });
    },
    { scope }
  );
}

export default function Eventi() {
  const scope = useReveal();
  useQuaderno(scope);

  const inArrivo = EVENTI.filter((e) => isInArrivo(e.iso)).sort((a, b) => a.iso.localeCompare(b.iso));
  const conclusi = EVENTI.filter((e) => !isInArrivo(e.iso)).sort((a, b) => b.iso.localeCompare(a.iso));

  return (
    <section className="section section-continua section-eventi" id="eventi" ref={scope}>
      <div className="container">
        <p className="kicker" data-reveal>Elemento 04 · In laboratorio</p>
        <h2 className="section-title" data-reveal>Eventi &amp; progetti in corso</h2>
        <p className="section-text" data-reveal>
          Il quaderno degli esperimenti di Cave Lab: quello che bolle in pentola questa stagione.
        </p>

        {inArrivo.length > 0 ? (
          <ol className="lab-timeline" data-reveal-stagger>
            {inArrivo.map((evento, i) => {
              const gruppo = GRUPPI[evento.gruppo];
              return (
                <li className="lab-step" key={evento.title}>
                  <span className="lab-step-index">{String(i + 1).padStart(2, "0")}</span>
                  <div className="lab-step-card">
                    <span className="lab-step-date">{evento.date}</span>
                    <h3 className="lab-step-title">{evento.title}</h3>
                    <p className="lab-step-text">{evento.desc}</p>
                    {gruppo && (
                      <a
                        href={COMMUNITY.inviteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lab-step-gruppo"
                        style={{ "--tile-color": gruppo.color }}
                      >
                        <span className="lab-step-gruppo-symbol" aria-hidden="true">{gruppo.symbol}</span>
                        Entra nella community
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="lab-vuoto" data-reveal>
            Nuovi esperimenti in preparazione: le date arrivano per prime nella community.
          </p>
        )}

        <Archivio conclusi={conclusi} />
      </div>
    </section>
  );
}
