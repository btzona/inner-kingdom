import "./style.css";
import { authors, type Author, type Passage } from "./data/authors";
import { lifePage } from "./data/life";
import {
  srfNav,
  srfPageById,
  type SrfImage,
  type SrfPage,
  type SrfQuote,
  type SrfVideo,
} from "./data/srf";

type PageId = "home" | "sources" | "bible" | "life" | string;

type Post = {
  href: string;
  kicker: string;
  title: string;
  excerpt: string;
};

const root = document.querySelector<HTMLElement>("#app");
if (!root) {
  throw new Error("Missing #app root");
}
const app: HTMLElement = root;

const page = document.body.dataset.page ?? "home";

const dawnAlt =
  "A young seed sprouting beside a misty lake at dawn";

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function sourceById(id: string): Author | undefined {
  return authors.find((author) => author.id === id);
}

function dawnPicture(className: string): HTMLElement {
  const figure = el("picture", className);
  const webp = document.createElement("source");
  webp.type = "image/webp";
  webp.srcset = "/images/dawn-780.webp 780w, /images/dawn.webp 1280w";
  webp.sizes = "(min-width: 800px) 72rem, 100vw";
  const img = el("img");
  img.src = "/images/dawn.jpg";
  img.alt = dawnAlt;
  img.width = 1280;
  img.height = 720;
  img.decoding = "async";
  figure.append(webp, img);
  return figure;
}

function renderHeader(current: PageId): HTMLElement {
  const header = el("header", "site-header");
  const bar = el("div", "header-bar");
  const brand = el("a", "brand", "The Kingdom Within");
  brand.href = "/";

  const nav = el("nav", "site-nav");
  nav.setAttribute("aria-label", "Primary");
  const links: Array<[string, string, PageId]> = [
    ["/", "Home", "home"],
    ["/self-realization.html", "Self-Realization", "self-realization"],
    ["/life.html", "Life, Abundantly", "life"],
    ["/bible.html", "Bible", "bible"],
    ["/sources.html", "Sources", "sources"],
  ];
  const onSrf = srfNav.some((item) => item.id === current);
  for (const [href, label, id] of links) {
    const link = el("a", id === "self-realization" ? "nav-feature" : undefined, label);
    link.href = href;
    if (
      current === id ||
      (id === "self-realization" && onSrf) ||
      (id === "sources" &&
        authors.some((author) => author.id === current && author.id !== "bible"))
    ) {
      link.setAttribute("aria-current", "page");
    }
    nav.append(link);
  }

  bar.append(brand, nav);
  header.append(bar);
  return header;
}

function renderFooter(): HTMLElement {
  const footer = el("footer", "site-footer");
  footer.append(
    el(
      "p",
      undefined,
      "Passages are quoted from the named translations and works. Public-domain translations are used where available.",
    ),
  );
  return footer;
}

function renderPassage(passage: Passage, index: number): HTMLElement {
  const article = el("article", "passage");
  const number = el("p", "passage-index", String(index + 1).padStart(2, "0"));
  const quote = el("blockquote");
  quote.append(el("p", undefined, passage.text));
  const cite = el("cite", undefined, passage.source);
  article.append(number, quote, cite);
  return article;
}

function feedPosts(): Post[] {
  const bible = sourceById("bible");
  return [
    {
      href: "/self-realization.html",
      kicker: "Featured",
      title: "Self-Realization",
      excerpt:
        "Paramahansa Yogananda and the path of Self-Realization Fellowship: the kingdom within, Kriya Yoga, and a life of meditation.",
    },
    {
      href: "/life.html",
      kicker: "Life",
      title: lifePage.title,
      excerpt:
        "Jesus as a teacher of full, vibrant living: joy, strength, resilience, and using what you were given.",
    },
    {
      href: "/bible.html",
      kicker: "Scripture",
      title: bible?.name ?? "Core Bible Passages",
      excerpt: bible?.intro ?? "",
    },
    ...authors
      .filter((author) => author.id !== "bible")
      .map((author) => ({
        href: `/${author.id}.html`,
        kicker: "Source",
        title: author.name,
        excerpt: author.intro,
      })),
  ];
}

function renderPost(post: Post, featured = false): HTMLElement {
  const article = el("article", featured ? "post post-featured" : "post");
  const body = el("div", "post-body");
  body.append(el("p", "kicker", post.kicker));
  const title = el("h2");
  const titleLink = el("a", undefined, post.title);
  titleLink.href = post.href;
  title.append(titleLink);
  body.append(title);
  body.append(el("p", "excerpt", post.excerpt));
  const more = el("a", "read-more", "Read more");
  more.href = post.href;
  body.append(more);
  article.append(body);
  return article;
}

function renderHome(): HTMLElement {
  const wrap = el("div", "home");
  const hero = el("section", "hero");
  const media = el("div", "hero-media");
  media.append(dawnPicture("hero-picture"));
  const copy = el("div", "hero-copy");
  copy.append(el("p", "kicker", "A quiet beginning"));
  copy.append(el("h1", undefined, "The life in you is already beginning."));
  copy.append(
    el(
      "p",
      "lede",
      "Passages on the kingdom within, gathered for clarity, courage, and a fuller way of living.",
    ),
  );
  hero.append(media, copy);
  wrap.append(hero);

  const main = el("main", "feed");
  main.append(el("p", "feed-label", "Posts"));
  feedPosts().forEach((post, index) => {
    main.append(renderPost(post, index === 0));
  });
  wrap.append(main);
  return wrap;
}

function renderArticleShell(
  kicker: string,
  title: string,
  lede: string,
  withDawn = false,
): { main: HTMLElement; body: HTMLElement } {
  const main = el("main", "article");
  const hero = el("header", "article-hero");
  if (withDawn) {
    const media = el("div", "article-media");
    media.append(dawnPicture("article-picture"));
    hero.append(media);
  }
  const intro = el("div", "article-intro");
  intro.append(el("p", "kicker", kicker));
  intro.append(el("h1", undefined, title));
  intro.append(el("p", "lede", lede));
  hero.append(intro);
  const body = el("div", "article-body");
  main.append(hero, body);
  return { main, body };
}

function renderAuthorPage(author: Author): HTMLElement {
  const { main, body } = renderArticleShell(
    author.id === "bible" ? "Scripture" : "Source",
    author.name,
    author.intro,
  );
  author.passages.forEach((passage, index) => {
    body.append(renderPassage(passage, index));
  });
  return main;
}

function renderSources(): HTMLElement {
  const main = el("main", "feed sources-feed");
  const intro = el("header", "sources-intro");
  intro.append(el("p", "kicker", "Index"));
  intro.append(el("h1", undefined, "Sources"));
  intro.append(
    el(
      "p",
      "lede",
      "Six readers of the inward teaching. Each post keeps the original passages and attributions.",
    ),
  );
  main.append(intro);
  authors
    .filter((author) => author.id !== "bible")
    .forEach((author) => {
      main.append(
        renderPost({
          href: `/${author.id}.html`,
          kicker: "Source",
          title: author.name,
          excerpt: author.intro,
        }),
      );
    });
  return main;
}

function renderLife(): HTMLElement {
  const { main, body } = renderArticleShell(
    lifePage.kicker,
    lifePage.title,
    lifePage.intro,
    true,
  );
  main.classList.add("life");

  for (const section of lifePage.sections) {
    const block = el("section", "life-section");
    block.id = section.id;
    block.append(el("h2", undefined, section.title));
    block.append(el("p", "section-framing", section.framing));
    section.quotes.forEach((quote, index) => {
      const article = renderPassage(quote, index);
      if (quote.note) {
        article.append(el("p", "note", quote.note));
      }
      block.append(article);
    });
    body.append(block);
  }
  return main;
}

function renderSrfQuote(quote: SrfQuote, index: number): HTMLElement {
  return renderPassage(quote, index);
}

function renderSrfImage(image: SrfImage): HTMLElement {
  const figure = el("figure", "portrait");
  const img = el("img");
  img.src = image.src;
  img.alt = image.alt;
  img.width = image.width;
  img.height = image.height;
  img.loading = "lazy";
  img.decoding = "async";
  const caption = el("figcaption");
  const credit = el("a", undefined, image.credit);
  credit.href = image.creditHref;
  credit.rel = "noopener noreferrer";
  caption.append(credit);
  figure.append(img, caption);
  return figure;
}

function renderSrfVideo(video: SrfVideo): HTMLElement {
  const figure = el("figure", "video");
  const frame = el("div", "video-frame");
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}`;
  iframe.title = video.title;
  iframe.loading = "lazy";
  iframe.allow =
    "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  frame.append(iframe);
  const caption = el("figcaption", undefined, `${video.title} · ${video.teacher}`);
  figure.append(frame, caption);
  return figure;
}

function renderSectionNav(current: string): HTMLElement {
  const nav = el("nav", "section-nav");
  nav.setAttribute("aria-label", "Self-Realization");
  for (const item of srfNav) {
    const link = el("a", undefined, item.label);
    link.href = item.href;
    if (item.id === current) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
  return nav;
}

function renderSrfPage(pageData: SrfPage): HTMLElement {
  const { main, body } = renderArticleShell(
    pageData.kicker,
    pageData.title,
    pageData.lede,
  );
  main.classList.add("srf");
  body.prepend(renderSectionNav(pageData.id));

  for (const section of pageData.sections) {
    const block = el("section", "life-section");
    block.id = section.id;
    block.append(el("h2", undefined, section.title));
    for (const paragraph of section.paragraphs) {
      block.append(el("p", "section-framing", paragraph));
    }
    if (section.image) block.append(renderSrfImage(section.image));
    section.quotes?.forEach((quote, index) => {
      block.append(renderSrfQuote(quote, index));
    });
    section.videos?.forEach((video) => {
      block.append(renderSrfVideo(video));
    });
    if (section.links?.length) {
      const list = el("ul", "srf-links");
      for (const item of section.links) {
        const li = el("li");
        const link = el("a", undefined, item.label);
        link.href = item.href;
        if (item.href.startsWith("http")) link.rel = "noopener noreferrer";
        li.append(link);
        list.append(li);
      }
      block.append(list);
    }
    body.append(block);
  }
  return main;
}

function render(): void {
  const fragment = document.createDocumentFragment();
  fragment.append(renderHeader(page));

  if (page === "home") {
    fragment.append(renderHome());
  } else if (page === "sources") {
    fragment.append(renderSources());
  } else if (page === "life") {
    fragment.append(renderLife());
  } else if (srfPageById(page)) {
    fragment.append(renderSrfPage(srfPageById(page)!));
  } else {
    const author = sourceById(page);
    if (!author) {
      const missing = el("main", "feed");
      missing.append(el("h1", undefined, "Page not found"));
      fragment.append(missing);
    } else {
      fragment.append(renderAuthorPage(author));
    }
  }

  fragment.append(renderFooter());
  app.replaceChildren(fragment);
}

render();
