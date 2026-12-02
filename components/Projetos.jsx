import { projetos } from "@/data/site";
import Revela from "./Revela";

// Mini tela do Emprio: uma conversa que aparece quando o cartão entra na tela.
function VisualEmprio() {
  return (
    <div className="visual visual-emprio" aria-hidden="true">
      <div className="ve-topo"><b>Emprio</b><span>Painel · Finanças · Documentos</span></div>
      <div className="ve-chat">
        <p className="ve-msg ve-pessoa">Quando vence meu DAS?</p>
        <p className="ve-msg ve-ia">
          Dia <b>20</b>. Já deixei a guia do mês separada para você conferir.
          <span className="ve-fonte">Fonte: LC 123/2006</span>
        </p>
        <p className="ve-msg ve-pessoa">Recebi essa nota, pode registrar?</p>
        <div className="ve-msg ve-cartao">
          <span>NFS-e · Cliente Botafogo</span>
          <span className="ve-acao">Confirmar registro</span>
        </div>
      </div>
    </div>
  );
}

// Mini via de dados da MIC-1: os registradores acendem em sequência enquanto o sinal corre pelo barramento.
const REGISTRADORES = ["MAR", "MDR", "PC", "MBR", "SP", "LV", "CPP", "TOS", "OPC", "H"];
function VisualMic1() {
  return (
    <div className="visual visual-mic1" aria-hidden="true">
      <div className="vm-regs">
        {REGISTRADORES.map((r, k) => (
          <span key={r} className="vm-reg" style={{ "--k": k }}>{r}</span>
        ))}
      </div>
      <div className="vm-barramento"><span className="vm-sinal" /></div>
      <div className="vm-ula">
        <span className="vm-ula-forma">ULA</span>
        <span className="vm-desloc">Deslocador</span>
        <code className="vm-instr">IADD · ILOAD · GOTO</code>
      </div>
    </div>
  );
}

const VISUAIS = { emprio: VisualEmprio, mic1: VisualMic1 };

export default function Projetos() {
  return (
    <section id="projetos" className="secao">
      <div className="container">
        <Revela className="secao-cabeca">
          <p className="secao-rotulo">Projetos</p>
          <h2 className="secao-titulo">Projetos que saíram do papel.</h2>
        </Revela>
        <div className="projetos">
          {projetos.map((p, idx) => {
            const Visual = VISUAIS[p.id];
            return (
              <Revela key={p.id} como="article" className={`projeto holofote ${idx % 2 ? "projeto-invertido" : ""}`}>
                <div className="projeto-visual">
                  {p.imagem ? <img src={p.imagem} alt={`Tela do ${p.nome}`} /> : Visual && <Visual />}
                </div>
                <div className="projeto-texto">
                  <p className="projeto-tipo">{p.tipo}</p>
                  <h3 className="projeto-nome">{p.nome}</h3>
                  <p className="projeto-resumo">{p.resumo}</p>
                  <ul className="projeto-destaques">
                    {p.destaques.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <ul className="chips" aria-label="Tecnologias">
                    {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <p className="projeto-equipe">{p.equipe}</p>
                  {p.demo && (
                    <p className="projeto-demo">
                      Teste com <code>{p.demo.email}</code> · senha <code>{p.demo.senha}</code>
                    </p>
                  )}
                  <div className="projeto-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-seta">
                        {l.rotulo} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </Revela>
            );
          })}
        </div>
      </div>
    </section>
  );
}
