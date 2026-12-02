import { processo } from "@/data/site";
import Revela from "./Revela";

export default function Processo() {
  return (
    <section id="processo" className="secao">
      <div className="container">
        <Revela className="secao-cabeca">
          <p className="secao-rotulo">Como funciona</p>
          <h2 className="secao-titulo">Quatro passos, sem complicação.</h2>
        </Revela>
        <ol className="processo">
          {processo.map((p, k) => (
            <Revela key={p.titulo} como="li" atraso={k * 110} className="passo">
              <span className="passo-numero">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="passo-titulo">{p.titulo}</h3>
              <p className="passo-texto">{p.texto}</p>
            </Revela>
          ))}
        </ol>
      </div>
    </section>
  );
}
