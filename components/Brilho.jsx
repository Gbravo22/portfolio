"use client";
import { useEffect } from "react";

// Luz que segue o mouse no fundo da página e nas bordas dos cartões com a classe "holofote".
export default function Brilho() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let quadro = 0;
    const mover = (e) => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        const raiz = document.documentElement;
        raiz.style.setProperty("--mx", `${e.clientX}px`);
        raiz.style.setProperty("--my", `${e.clientY}px`);
        document.querySelectorAll(".holofote").forEach((el) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--x", `${e.clientX - r.left}px`);
          el.style.setProperty("--y", `${e.clientY - r.top}px`);
        });
      });
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, []);
  return <div className="brilho" aria-hidden="true" />;
}
