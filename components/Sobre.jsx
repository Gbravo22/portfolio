import { sobre } from "@/data/site";
import Revela from "./Revela";

export default function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container sobre">
        <Revela>
          <p className="secao-rotulo">Sobre</p>
        </Revela>
        <Revela atraso={100}>
          {sobre.texto.map((t) => <p key={t} className="sobre-texto">{t}</p>)}
          <ul className="chips" aria-label="Tecnologias">
            {sobre.tecnologias.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Revela>
      </div>
    </section>
  );
}
