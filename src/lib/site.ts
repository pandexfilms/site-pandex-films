// Dados da Pandex usados no site inteiro. Mude aqui e muda em todas as páginas.

export const SITE_URL = "https://pandexfilms.com.br";

export const CONTACT = {
  email: "pandexfilms@gmail.com",
  instagram: "https://instagram.com/pandexfilms",
  instagramHandle: "@pandexfilms",
  city: "Recife, PE",
  whatsappNumber: "5581991677447",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  home: "Oi! Vim pelo site e quero uma proposta.",
  eventos: "Oi! Vi a página de eventos e quero falar sobre o meu próximo evento.",
  flutuante: "Olá! Gostaria de saber mais sobre os serviços da Pandex Films.",
};

// Fundo do topo da home: FYS. A /eventos usa o recap do EVM, que é o case de evento.
export const HERO_VIDEO_VIMEO_ID = "1248370560";
export const HERO_POSTER =
  "https://i.vimeocdn.com/video/2228413179-22ab943bf748cacfcb46c1e34313b5ac878b48cf0eaf102362ba4f7131238b91-d_1280?region=us";
export const EVENTOS_HERO_VIDEO_VIMEO_ID = "1244425709";
export const EVENTOS_HERO_POSTER =
  "https://i.vimeocdn.com/video/2223189673-e8dcdd5db84c2c8cd2ed7ac8268fcf063bdf045852565eb76c6ab618e06e71bc-d_1280?region=us";

export type Film = {
  slug: string;
  client: string;
  kind: string;
  vimeoId: string;
  // Créditos no formato do design system: o projeto se apresenta como obra.
  year: number;
  direction: string;
  city: string;
  // Contexto do case. Enquanto o texto real não chega, fica vazio e o card mostra só cliente e tipo.
  challenge?: string;
  delivered?: string;
  after?: string;
};

// FYS primeiro: é o vídeo principal do site. O EVM segue como case da /eventos.
export const FILMS: Film[] = [
  { slug: "fys", client: "FYS", kind: "Ativação de marca", vimeoId: "1248370560", year: 2026, direction: "Marcus Sampaio", city: "Recife–PE" },
  { slug: "imersao-evm", client: "Imersão EVM", kind: "Evento", vimeoId: "1244425709", year: 2026, direction: "Marcus Sampaio", city: "Recife–PE" },
  { slug: "cerveja-praya", client: "Cerveja Praya", kind: "Ativação de marca", vimeoId: "1244426713", year: 2026, direction: "Marcus Sampaio", city: "Recife–PE" },
];

// Pasta com mais trabalhos. Precisa estar com "Qualquer pessoa com o link pode ver" no Google Drive.
export const MORE_WORK_URL = "https://drive.google.com/drive/folders/1tTDsB03iiIi9-h1TQY1_YFlTZAGD9wVN?usp=share_link";

// Formatos que a Pandex entrega. Aparecem na faixa que corre abaixo do vídeo da home.
export const FORMATS = [
  "Cobertura em tempo real",
  "Aftermovie",
  "Recap de evento",
  "Reels",
  "Filme institucional",
  "Filme de marca",
  "Depoimento de cliente",
  "Fotografia",
  "Imagens com drone",
  "Conteúdo para redes sociais",
];

// O que se contrata (rodapé e campo "Tipo de projeto" do formulário).
// Os formatos de entrega, mais detalhados, ficam em FORMATS, na faixa da home.
export const SERVICES = [
  "Cobertura de evento",
  "Ativação de marca",
  "Filme institucional ou de marca",
  "Conteúdo para redes sociais",
  "Fotografia e imagens com drone",
];

// Logos da faixa de clientes, na ordem em que aparecem. Arquivo em public/clientes: PNG branco com fundo transparente.
// width e height são os do arquivo. "weight" ajusta o tamanho no olho: 1 é o padrão, menos para logo pesada, mais para logo com detalhe.
// Falta entrar: Mirai Intercâmbio.
export type Client = { name: string; logo: string; width: number; height: number; weight: number };
export const CLIENTS: Client[] = [
  { name: "FYS", logo: "/clientes/fys.png", width: 582, height: 459, weight: 0.8 },
  { name: "Cerveja Praya", logo: "/clientes/praya.png", width: 515, height: 799, weight: 1.3 },
  { name: "Natto", logo: "/clientes/natto.png", width: 866, height: 470, weight: 1.1 },
  { name: "Magic Algodão", logo: "/clientes/magic-algodao.png", width: 809, height: 788, weight: 1.25 },
  { name: "Mentos", logo: "/clientes/mentos.png", width: 900, height: 156, weight: 0.95 },
  { name: "Casas Bahia", logo: "/clientes/casas-bahia.png", width: 880, height: 194, weight: 1 },
];
