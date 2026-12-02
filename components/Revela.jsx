"use client";
import { useEffect, useRef } from "react";

// Faz o bloco subir e aparecer quando entra na tela (uma vez só).
export default function Revela({ children, como: Tag = "div", atraso = 0, className = "", ...resto }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.add("visivel");
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`revela ${className}`} style={{ "--atraso": `${atraso}ms` }} {...resto}>
      {children}
    </Tag>
  );
}
