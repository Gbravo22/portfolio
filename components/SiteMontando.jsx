"use client";
import { useEffect, useState } from "react";
import { exemplos } from "@/data/site";

const VELOCIDADE = 42; // ms por letra
const PAUSA = 2800; // tempo com o site pronto antes de trocar

export function IconeWhatsapp({ tamanho = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

// Janela de navegador que "monta" o site de um negócio de exemplo, e troca de negócio em seguida.
export default function SiteMontando() {
  const [i, setI] = useState(0);
  const [letras, setLetras] = useState(0);
  const [parado, setParado] = useState(false);
  const ex = exemplos[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setParado(true);
      setLetras(ex.titulo.length);
      return;
    }
    setLetras(0);
    let n = 0;
    let proximo;
    const digitar = () => {
      n += 1;
      setLetras(n);
      if (n < ex.titulo.length) proximo = setTimeout(digitar, VELOCIDADE);
      else proximo = setTimeout(() => setI((v) => (v + 1) % exemplos.length), PAUSA);
    };
    proximo = setTimeout(digitar, 500);
    return () => clearTimeout(proximo);
  }, [i, ex.titulo.length]);

  return (
    <figure className="janela" aria-label={`Exemplo de site: ${ex.negocio}, ${ex.tipo.toLowerCase()}`}>
      <div className="janela-barra">
        <span className="janela-ponto" />
        <span className="janela-ponto" />
        <span className="janela-ponto" />
        <span className="janela-url">{ex.dominio}</span>
      </div>
      <div className={`mock ${parado ? "mock-parado" : ""}`} key={i} style={{ "--cor": ex.cor }}>
        <div className="mock-nav anima" style={{ "--d": "0ms" }}>
          <b>{ex.negocio}</b>
          <span /><span /><span />
        </div>
        <div className="mock-corpo">
          <div className="mock-texto">
            <small className="anima" style={{ "--d": "150ms" }}>{ex.tipo} · {ex.bairro}</small>
            <p className="mock-titulo">
              {ex.titulo.slice(0, letras)}
              {!parado && <span className="mock-cursor" />}
            </p>
            <span className="mock-botao anima" style={{ "--d": "1700ms" }}>{ex.botao}</span>
          </div>
          <div className="mock-foto anima" style={{ "--d": "350ms" }} />
        </div>
        <div className="mock-cartoes">
          {[0, 1, 2].map((k) => (
            <span key={k} className="anima" style={{ "--d": `${900 + k * 120}ms` }} />
          ))}
        </div>
        <span className="mock-whats anima-pop" style={{ "--d": "2100ms" }}><IconeWhatsapp /></span>
      </div>
      <figcaption className="janela-legenda">
        <span>Exemplo fictício</span>
        <span className="janela-indicadores" aria-hidden="true">
          {exemplos.map((e, k) => <span key={e.negocio} className={k === i ? "ativo" : ""} />)}
        </span>
      </figcaption>
    </figure>
  );
}
