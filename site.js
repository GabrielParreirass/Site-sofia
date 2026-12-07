"use strict";

const content = window.menteSemente;
const select = (query) => document.querySelector(query);
const clean = (value) => typeof value === "string" ? value.trim() : "";

function element(tag, className = "", label = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function httpsUrl(value, allowedDomains) {
  try {
    const url = new URL(clean(value));
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (allowedDomains && !allowedDomains.some(
      (domain) => url.hostname === domain || url.hostname.endsWith("." + domain)
    )) return null;
    return url;
  } catch {
    return null;
  }
}

function instagramUrl(value, isPost) {
  const url = httpsUrl(value, ["instagram.com"]);
  if (!url) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (isPost) {
    return parts.length === 2 && ["p", "reel", "reels", "tv"].includes(parts[0]) && /^[\w-]+$/.test(parts[1])
      ? url.href : null;
  }
  return parts.length === 1 && /^[\w.]+$/.test(parts[0]) ? url.href : null;
}

function mediaPath(value) {
  const path = clean(value);
  if (!path) return null;
  if (/^(?:[a-z][a-z\d+.-]*:|[\\/]{2})/i.test(path)) return httpsUrl(path)?.href ?? null;
  return path;
}

function imageFor(item, eager = false) {
  const src = mediaPath(item?.src);
  if (!src) return null;
  const image = element("img");
  image.alt = clean(item.alt);
  image.decoding = "async";
  image.loading = eager ? "eager" : "lazy";
  if (item.width && item.height) {
    image.width = item.width;
    image.height = item.height;
  }
  if (item.posicao) image.style.objectPosition = item.posicao;
  image.src = src;
  return image;
}

function videoFor(item, label) {
  const src = mediaPath(item?.src);
  if (!src) return null;
  const video = element("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.setAttribute("aria-label", clean(item.legenda) || label);
  const poster = mediaPath(item.poster);
  if (poster) video.poster = poster;
  video.src = src;

  const subtitles = mediaPath(item.legendas);
  if (subtitles) {
    const track = element("track");
    track.kind = "captions";
    track.srclang = "pt-BR";
    track.label = "Português (Brasil)";
    track.src = subtitles;
    video.append(track);
  }
  const fallback = element("a", "", "Abrir o arquivo de vídeo");
  fallback.href = src;
  video.append(fallback);
  return video;
}

function linkFor(label, href, className) {
  const link = element("a", className, label);
  link.href = href;
  return link;
}

function setupMenu() {
  const toggle = select(".menu-toggle");
  const nav = select("#navegacao");
  const smallScreen = matchMedia("(max-width: 760px)");

  function setExpanded(expanded) {
    toggle.setAttribute("aria-expanded", String(expanded));
    nav.hidden = smallScreen.matches && !expanded;
  }

  function adaptMenu() {
    toggle.hidden = !smallScreen.matches;
    if (smallScreen.matches && nav.contains(document.activeElement)) toggle.focus();
    setExpanded(false);
  }

  toggle.addEventListener("click", () => setExpanded(nav.hidden));
  nav.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!smallScreen.matches || !link) return;
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
    setExpanded(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
    setExpanded(false);
    toggle.focus();
  });

  smallScreen.addEventListener("change", adaptMenu);
  adaptMenu();
}

function renderImages() {
  for (const slot of document.querySelectorAll("[data-image]")) {
    const key = slot.dataset.image;
    const eager = ["retrato", "selo"].includes(key) || slot.closest(".site-header");
    const image = imageFor(content.imagens[key], eager);
    if (!image) {
      slot.hidden = true;
      continue;
    }
    if (key === "retrato") image.fetchPriority = "high";
    slot.append(image);
  }
  const icon = mediaPath(content.imagens.simbolo?.src);
  if (icon) {
    const link = element("link");
    link.rel = "icon";
    link.href = icon;
    document.head.append(link);
  }
}

function renderPoemMedia() {
  const container = select("[data-poem-media]");
  const video = videoFor(content.poema.video, "Sofia Mariás lê o poema");
  if (video) container.append(video);
  const reels = instagramUrl(content.poema.reels, true);
  if (reels) container.append(linkFor("Ouvir o poema no Instagram", reels, "button"));
  container.hidden = !container.childElementCount;
}

function galleryItem(item, dialog) {
  const caption = clean(item.legenda);
  const figure = element("figure");

  if (item.tipo === "video") {
    const video = videoFor(item, "Vídeo da galeria");
    if (!video) return null;
    figure.append(video);
  } else {
    const image = imageFor(item);
    if (!image || !image.alt) return null;
    const link = linkFor("", image.getAttribute("src"), "");
    link.setAttribute("aria-label", "Ampliar foto. " + image.alt);
    link.append(image);
    link.addEventListener("click", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
      event.preventDefault();
      const expandedImage = dialog.querySelector("img");
      expandedImage.alt = image.alt;
      expandedImage.src = image.src;
      const dialogCaption = dialog.querySelector("figcaption");
      dialogCaption.textContent = caption;
      dialogCaption.hidden = !caption;
      dialog.showModal();
    });
    figure.append(link);
  }

  if (caption) figure.append(element("figcaption", "", caption));
  return figure;
}

function renderGalleries() {
  const dialog = select(".photo-dialog");
  for (const gallery of document.querySelectorAll("[data-gallery]")) {
    for (const item of content.galerias[gallery.dataset.gallery] ?? []) {
      const figure = item && galleryItem(item, dialog);
      if (figure) gallery.append(figure);
    }
    gallery.hidden = !gallery.childElementCount;
    if (gallery.dataset.gallery === "registros") select("[data-practice]").hidden = gallery.hidden;
  }
}

function renderBook() {
  const book = content.ebook;
  const title = clean(book.titulo);
  const description = clean(book.descricao);
  const cover = imageFor(book.capa);
  if (!title || !description || !cover) return;
  if (!cover.alt) cover.alt = "Capa de " + title;

  const heading = element("h3", "", title);
  heading.id = "ebook-titulo";
  const details = element("div");
  details.append(element("p", "eyebrow", "E-book"), heading, element("p", "", description));
  const checkout = httpsUrl(book.hotmart, ["hotmart.com", "hotm.art"]);
  if (checkout && checkout.pathname !== "/") {
    details.append(linkFor("Comprar na Hotmart", checkout.href, "button button-primary"));
  }

  const offer = select("[data-book-offer]");
  offer.append(cover, details);
  offer.hidden = false;
  const shortcut = select("[data-book-shortcut]");
  shortcut.href = "#ebook";
  shortcut.textContent = "Ver o e-book";
  for (const listedTitle of document.querySelectorAll(".book-list h3")) {
    if (listedTitle.textContent.localeCompare(title, "pt-BR", { sensitivity: "base" }) === 0) {
      listedTitle.parentElement.hidden = true;
    }
  }
}

function renderInstagram(profile) {
  const instagram = select("#instagram");
  const profileLink = select("[data-instagram-profile]");
  if (profile) {
    profileLink.href = profile;
    profileLink.hidden = false;
  }

  const posts = select("[data-instagram-posts]");
  for (const post of content.instagram.publicacoes) {
    const href = instagramUrl(post?.url, true);
    const title = clean(post?.titulo);
    const cover = imageFor(post?.capa);
    if (!href || !title || !cover) continue;
    const link = linkFor("", href, "instagram-card");
    link.append(cover, element("h3", "", title));
    posts.append(link);
  }
  posts.hidden = !posts.childElementCount;
  instagram.hidden = !profile && posts.hidden;
  select("[data-instagram-nav]").hidden = instagram.hidden;
}

function renderContact(profile) {
  const contact = content.contato;
  const container = select("[data-contact-links]");
  const whatsapp = clean(contact.whatsapp).replace(/[\s()+.-]/g, "");
  const email = clean(contact.email);

  if (/^[1-9]\d{7,14}$/.test(whatsapp)) {
    container.append(linkFor("Falar pelo WhatsApp", "https://wa.me/" + whatsapp, "button"));
  }
  if (/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)) {
    container.append(linkFor("Enviar um e-mail", "mailto:" + email, "button"));
  }
  if (profile) container.append(linkFor("Falar pelo Instagram", profile, "button"));
  container.hidden = !container.childElementCount;
  select("[data-contact-status]").hidden = !container.hidden;

  const registration = clean(contact.crp);
  if (registration) {
    const crp = select("[data-crp]");
    crp.textContent = "CRP " + registration;
    crp.hidden = false;
  }
}

if (content) {
  setupMenu();
  renderImages();
  renderPoemMedia();
  renderGalleries();
  renderBook();
  const profile = instagramUrl(content.instagram.perfil, false);
  renderInstagram(profile);
  renderContact(profile);
}
