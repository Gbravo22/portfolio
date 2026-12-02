import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Faixa from "@/components/Faixa";
import Projetos from "@/components/Projetos";
import Processo from "@/components/Processo";
import Servicos from "@/components/Servicos";
import Sobre from "@/components/Sobre";
import Contato from "@/components/Contato";
import Rodape from "@/components/Rodape";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Faixa />
        <Projetos />
        <Processo />
        <Servicos />
        <Sobre />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
