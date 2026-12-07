# Mente Semente, por Sofia Mariás

Landing page estática em português do Brasil. Abra `index.html` no navegador para visualizar a página. As fotos, o logo e as fontes ficam locais, e a página dispensa instalação de dependências.

## Editar

| Local | Conteúdo |
| --- | --- |
| `index.html` | Textos, poema, títulos dos livros e ações internas. |
| `conteudo.js` | Dados de publicação, imagens, vídeos, galerias, contatos e CRP. Os comentários mostram o formato de cada campo. |
| `styles.css` | Paleta, tipografia e layout responsivo. |
| `assets/` | Mídias otimizadas e fontes com suas licenças. |

### Ativar as seções e os canais

- **E-book.** Preencha `ebook.titulo`, `ebook.descricao` e `ebook.capa` para mostrar a oferta. Em `ebook.hotmart`, cole o link HTTPS oficial de compra da Hotmart (`hotmart.com` ou `hotm.art`) para ativar o botão. A compra é feita na Hotmart.
- **Instagram.** Adicione a URL de `instagram.perfil` e, se houver, cada publicação em `instagram.publicacoes`, com título, capa e link para o post original. O menu só exibe Instagram quando há um perfil ou uma publicação completa.
- **Contato e CRP.** Preencha os canais oficiais em `contato.whatsapp` (com DDI e DDD), `contato.email` e/ou `instagram.perfil`. O valor informado em `contato.crp` aparece no rodapé.
- **Poema.** Em `poema.video`, configure um vídeo, uma imagem de capa opcional e, se houver, as legendas em WebVTT. Use `poema.reels` para o link direto da leitura no Instagram.
- **Oficina.** Adicione as fotos e os vídeos confirmados em `galerias.oficina`. O ZIP recebido contém fotos de Sofia em práticas de atenção plena, leitura e escrita, sem identificação de evento. As selecionadas aparecem como registros de Sofia em `galerias.registros`.
- Para cada nova mídia local, copie o arquivo para `assets/` e referencie o caminho a partir de `index.html`. Para fotos descritivas, preencha `alt`. Use vídeos MP4 (H.264/AAC) comprimidos. Todos iniciam pausados.

## Hospedar

Copie `index.html`, `styles.css`, `conteudo.js`, `site.js` e `assets/` para a pasta pública da hospedagem estática, preservando essa estrutura. Os arquivos originais do WhatsApp ficam fora dessa cópia.

Faltam os dados comerciais e o link de compra do e-book, os canais oficiais e o CRP, o perfil e as publicações do Instagram, a leitura do poema e os registros identificados da oficina. As seções opcionais e os links se ajustam conforme esses dados forem configurados.
# Site-sofia
