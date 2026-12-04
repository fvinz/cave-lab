import { useEffect, useRef, useState } from "react";

/* Clip breve senza audio: parte in loop quando è visibile e si ferma
   quando esce dallo schermo. Con prefers-reduced-motion resta ferma
   sul poster, con i controlli per avviarla a mano.
   `v`: { src, poster, w, h, alt } */
export default function ClipMuta({ v }) {
  const ref = useRef(null);
  const [fermo, setFermo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFermo(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={v.src}
      poster={v.poster}
      width={v.w}
      height={v.h}
      muted
      loop
      playsInline
      preload="none"
      controls={fermo}
      aria-label={v.alt}
    />
  );
}
