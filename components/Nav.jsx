import { pessoa, linkWhatsapp } from "@/data/site";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#inicio" className="nav-marca">
          <span className="nav-sinal" aria-hidden="true">GB</span>
          {pessoa.nome}
        </a>
        <nav aria-label="Seções">
          <ul className="nav-links">
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#processo">Como funciona</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <a href={linkWhatsapp} className="botao botao-pequeno" target="_blank" rel="noopener noreferrer">
          Orçamento
        </a>
      </div>
    </header>
  );
}
