import { pessoa } from "@/data/site";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">© {new Date().getFullYear()} {pessoa.nome}</div>
    </footer>
  );
}
