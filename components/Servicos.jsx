import { servicos, linkWhatsapp } from "@/data/site";
import Revela from "./Revela";

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <div className="container">
        <Revela className="secao-cabeca">
          <p className="secao-rotulo">Serviços</p>
          <h2 className="secao-titulo">Escolha o tamanho certo para o seu negócio.</h2>
        </Revela>
        <div className="servicos">
          {servicos.map((s, k) => (
            <Revela key={s.nome} como="article" atraso={k * 110} className={`servico holofote ${k === 1 ? "servico-destaque" : ""}`}>
              {k === 1 && <span className="servico-selo">Recomendado</span>}
              <h3 className="servico-nome">{s.nome}</h3>
              <p className="servico-para">{s.paraQuem}</p>
              <ul className="servico-itens">
                {s.itens.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <p className="servico-preco">{s.preco}</p>
            </Revela>
          ))}
        </div>
        <Revela className="servicos-acao">
          <a href={linkWhatsapp} className="botao" target="_blank" rel="noopener noreferrer">
            Pedir orçamento pelo WhatsApp <span aria-hidden="true">→</span>
          </a>
        </Revela>
      </div>
    </section>
  );
}
