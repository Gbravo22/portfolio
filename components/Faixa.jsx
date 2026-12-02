import { faixa } from "@/data/site";

export default function Faixa() {
  // A lista aparece duas vezes para a rolagem infinita não ter emenda.
  const itens = [...faixa, ...faixa];
  return (
    <div className="faixa">
      <p className="sr-only">{faixa.join(", ")}</p>
      <div className="faixa-trilho" aria-hidden="true">
        {itens.map((t, k) => (
          <span key={k} className="faixa-item">
            {t}
            <span className="faixa-estrela">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
