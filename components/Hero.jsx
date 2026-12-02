import { linkWhatsapp, palavrasHero, subtituloHero } from "@/data/site";
import PalavraRotativa from "./PalavraRotativa";
import SiteMontando from "./SiteMontando";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-grade" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-texto">
          <p className="etiqueta entra" style={{ "--d": "0ms" }}>
            <span className="pulso" /> Disponível para novos projetos
          </p>
          <h1 className="hero-titulo entra" style={{ "--d": "100ms" }}>
            Sites que fazem o seu negócio <PalavraRotativa palavras={palavrasHero} />
          </h1>
          <p className="hero-sub entra" style={{ "--d": "220ms" }}>{subtituloHero}</p>
          <div className="hero-acoes entra" style={{ "--d": "340ms" }}>
            <a href={linkWhatsapp} className="botao" target="_blank" rel="noopener noreferrer">
              Pedir orçamento <span aria-hidden="true">→</span>
            </a>
            <a href="#projetos" className="botao botao-fantasma">Ver projetos</a>
          </div>
        </div>
        <div className="hero-janela entra" style={{ "--d": "250ms" }}>
          <SiteMontando />
        </div>
      </div>
    </section>
  );
}
