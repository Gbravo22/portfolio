import { pessoa, linkWhatsapp } from "@/data/site";
import { IconeWhatsapp } from "./SiteMontando";
import Revela from "./Revela";

export default function Contato() {
  const canais = [
    { rotulo: "E-mail", valor: pessoa.email, href: `mailto:${pessoa.email}` },
    pessoa.linkedin && { rotulo: "LinkedIn", valor: "Ver perfil", href: pessoa.linkedin },
    { rotulo: "GitHub", valor: pessoa.github.replace("https://", ""), href: pessoa.github },
  ].filter(Boolean);

  return (
    <section id="contato" className="contato">
      <div className="contato-luz" aria-hidden="true" />
      <div className="container">
        <Revela>
          <h2 className="contato-titulo">
            Vamos colocar o seu negócio <em>no ar?</em>
          </h2>
        </Revela>
        <Revela atraso={120} className="contato-acoes">
          <a href={linkWhatsapp} className="botao botao-grande" target="_blank" rel="noopener noreferrer">
            <IconeWhatsapp tamanho={24} /> {pessoa.whatsappExibido}
          </a>
          <p className="contato-nota">Me conte sobre o seu negócio e eu preparo uma proposta.</p>
        </Revela>
        <Revela atraso={220} como="ul" className="contatos">
          {canais.map((c) => (
            <li key={c.rotulo}>
              <span className="contato-rotulo">{c.rotulo}</span>
              <a
                href={c.href}
                className="link-seta"
                {...(c.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {c.valor} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </Revela>
      </div>
    </section>
  );
}
