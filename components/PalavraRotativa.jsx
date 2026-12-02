"use client";
import { useEffect, useState } from "react";

export default function PalavraRotativa({ palavras, intervalo = 2400 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % palavras.length), intervalo);
    return () => clearInterval(t);
  }, [palavras.length, intervalo]);
  return (
    <span className="rotativa">
      {/* A key nova reinicia a animação de entrada a cada troca. */}
      <span key={i} className="rotativa-palavra">{palavras[i]}</span>
    </span>
  );
}
