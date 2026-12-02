// Todo o conteúdo do site fica aqui. Para mudar um texto, um link ou um preço,
// edite este arquivo: os componentes só leem estes dados.

export const pessoa = {
  nome: "Gabriel Bravo",
  titulo: "Desenvolvedor web",
  frase: "Crio sites e sistemas para negócios que querem aparecer e vender mais.",
  local: "Rio de Janeiro",
  email: "gabrielbravo@id.uff.br",
  whatsapp: "5521995544964",
  whatsappExibido: "(21) 99554-4964",
  github: "https://github.com/Gbravo22",
  // TODO: colocar o endereço do perfil, por exemplo https://www.linkedin.com/in/seu-usuario
  linkedin: "",
};

// A palavra final do título da abertura troca entre estas.
export const palavrasHero = ["aparecer", "vender", "crescer"];
export const subtituloHero =
  "Sou o Gabriel, desenvolvedor no Rio. Crio sites rápidos, bonitos e prontos para celular, com o seu WhatsApp a um toque do cliente.";

// Negócios FICTÍCIOS que aparecem sendo montados na janela da abertura.
export const exemplos = [
  { negocio: "Studio Bela", dominio: "studiobela.com.br", tipo: "Salão de beleza", bairro: "Tijuca", titulo: "Seu cabelo do jeito que você imaginou", botao: "Agendar horário", cor: "#ff6b9a" },
  { negocio: "Doce Carioca", dominio: "docecarioca.com.br", tipo: "Confeitaria", bairro: "Botafogo", titulo: "Bolos e doces feitos no mesmo dia", botao: "Fazer encomenda", cor: "#ffa940" },
  { negocio: "Rafael Elétrica", dominio: "rafaeleletrica.com.br", tipo: "Eletricista", bairro: "Copacabana", titulo: "Instalação e reparo com hora marcada", botao: "Pedir visita", cor: "#4d9bff" },
];

// Faixa que corre entre a abertura e os projetos.
export const faixa = ["Pronto para celular", "Botão de WhatsApp", "Pensado para o Google", "Carrega rápido", "Domínio próprio", "Fácil de atualizar"];

export const processo = [
  { titulo: "Conversa", texto: "Você me conta sobre o seu negócio pelo WhatsApp." },
  { titulo: "Proposta", texto: "Envio o que entra no site, o prazo e o valor." },
  { titulo: "Construção", texto: "Você acompanha uma prévia e pede os ajustes." },
  { titulo: "No ar", texto: "Publico com o seu domínio e mostro como atualizar." },
];

const mensagemWhatsapp = "Olá, Gabriel! Vi seu portfólio e quero um orçamento de site.";

export const linkWhatsapp = `https://wa.me/${pessoa.whatsapp}?text=${encodeURIComponent(mensagemWhatsapp)}`;

export const projetos = [
  {
    id: "emprio",
    nome: "Emprio",
    tipo: "Produto com IA · Hackathon",
    resumo:
      "Assistente em chat para o microempreendedor do Rio: DAS, notas fiscais, cobranças e o limite de faturamento do ano em uma conversa. A IA prepara, a pessoa confere e decide.",
    destaques: [
      "Lê nota fiscal por foto ou PDF e confere os dados antes de registrar",
      "Painel do mês, finanças do ano e biblioteca de documentos",
      "No ar, com conta de demonstração para testar",
    ],
    tecnologias: ["Next.js", "React", "Node.js", "PostgreSQL", "Claude (IA)"],
    equipe: "Feito em equipe de 4 pessoas",
    links: [
      { rotulo: "Ver no ar", href: "https://hackathon-1565.vercel.app" },
      { rotulo: "Código", href: "https://github.com/LucasPortinho/hackathon-1565" },
    ],
    // Login público da demonstração, o mesmo que está no README do projeto.
    demo: { email: "rafael@emprio.demo", senha: "emprio-demo" },
    imagem: null, // TODO: print do Emprio em public/projetos/emprio.png
  },
  {
    id: "mic1",
    nome: "Simulador MIC-1",
    tipo: "Trabalho da faculdade",
    resumo:
      "Simulador gráfico da microarquitetura MIC-1, do livro Organização Estruturada de Computadores, de Tanenbaum. Roda no Windows e no Linux sem precisar instalar o Java.",
    destaques: [
      "Interface gráfica em JavaFX",
      "Versões prontas para baixar e usar",
    ],
    tecnologias: ["Java", "JavaFX", "CSS"],
    equipe: "Feito em equipe de 3 pessoas",
    links: [
      { rotulo: "Código", href: "https://github.com/Costa-08/Projeto_Arq" },
      {
        rotulo: "Baixar para Windows",
        href: "https://github.com/Costa-08/Projeto_Arq/releases/download/v1.0.0/versao_windows.zip",
      },
    ],
    demo: null,
    imagem: null, // TODO: print do simulador em public/projetos/mic1.png
  },
];

// Preços PROVISÓRIOS: ajuste antes de divulgar o site.
export const servicos = [
  {
    nome: "Site de uma página",
    paraQuem: "Para quem precisa aparecer no Google e receber contatos.",
    itens: ["Uma página com tudo sobre o negócio", "Botão de WhatsApp", "Mapa, horário e redes sociais", "Pronto para celular"],
    preco: "a partir de R$ 600",
  },
  {
    nome: "Site completo",
    paraQuem: "Para quem quer mostrar produtos, serviços ou cardápio.",
    itens: ["Várias páginas", "Catálogo, cardápio ou galeria", "Formulário de contato", "Pronto para celular"],
    preco: "a partir de R$ 1.500",
  },
  {
    nome: "Manutenção",
    paraQuem: "Para não se preocupar com o site depois de pronto.",
    itens: ["Hospedagem e domínio", "Pequenas alterações no mês", "Suporte pelo WhatsApp"],
    preco: "R$ 80 por mês",
  },
];

export const sobre = {
  texto: [
    "Sou o Gabriel, estudante na UFF e desenvolvedor no Rio de Janeiro.",
    "Gosto de transformar problemas reais em sistemas simples de usar: do site de um pequeno negócio a um produto com inteligência artificial.",
  ],
  tecnologias: ["JavaScript", "React", "Next.js", "Node.js", "Java", "PostgreSQL"],
};
