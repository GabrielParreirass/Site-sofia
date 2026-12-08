// Caminhos em relação ao index.html. Deixe os campos pendentes vazios.
window.menteSemente = {
  imagens: {
    simbolo: { src: "assets/mente-semente-simbolo.png", width: 256, height: 256 },
    selo: { src: "assets/mente-semente-selo.jpg", width: 240, height: 240 },
    retrato: {
      src: "assets/sofia-retrato.jpg",
      alt: "Sofia Mariás com o queixo apoiado na mão",
      width: 640,
      height: 640,
    },
    sobre: {
      src: "assets/sofia-sobre.jpg",
      alt: "Sofia sentada junto à janela, com um caderno no colo",
      width: 853,
      height: 1280,
    },
    poema: {
      src: "assets/sofia-lendo.jpg",
      alt: "Sofia lendo junto à janela",
      width: 853,
      height: 1280,
    },
  },

  poema: {
    reels: "",
    video: null,
    // video: { src: "assets/poema.mp4", poster: "assets/poema.jpg", legendas: "assets/poema.vtt", legenda: "Sofia lê o poema" },
  },

  galerias: {
    // Use somente registros confirmados da oficina.
    oficina: [
      // { src: "assets/oficina.jpg", alt: "Descrição da foto", legenda: "Legenda opcional" },
      // { tipo: "video", src: "assets/oficina.mp4", poster: "assets/oficina-video.jpg", legendas: "assets/oficina.vtt", legenda: "Descrição do vídeo" },
    ],
    registros: [
      {
        src: "assets/sofia-meditacao.jpg",
        alt: "Sofia em postura de meditação, de olhos fechados e com as mãos nos joelhos",
        posicao: "center 42%",
      },
      {
        src: "assets/sofia-escrita.jpg",
        alt: "Detalhe das mãos de Sofia escrevendo em um caderno",
      },
      {
        src: "assets/sofia-leitura-pb.jpg",
        alt: "Fotografia em preto e branco de Sofia lendo em uma poltrona",
        posicao: "center 56%",
      },
    ],
  },

  ebook: {
    titulo: "",
    descricao: "",
    capa: null, // { src: "assets/capa.jpg", alt: "Descrição da capa" }
    hotmart: "",
  },

  // Caminho do arquivo em assets/ ou URL HTTPS direta de cada livro.
  livros: {
    "jornada-do-cultivo": "",
    "365-sementes-diarias": "",
    "geografia-do-lado-de-dentro": "",
    "21-dias-de-presenca": "",
  },

  instagram: {
    perfil: "https://www.instagram.com/sofiamariasmentesemente/",
    feedFotos: "", // URL pública do feed JSON. Veja o formato no README.
    publicacoes: [
      // { titulo: "Título do post ou do Reels", url: "https://www.instagram.com/p/…/", capa: { src: "assets/publicacao.jpg", alt: "Descrição da imagem" } },
    ],
  },

  contato: {
    whatsapp: "", // DDI, DDD e número. Exemplo de formato: +55 DDD número.
    email: "",
    crp: "", // Somente o registro, sem o prefixo CRP.
  },
};
