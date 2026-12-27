import "./style.css";
import { authors, type Author, type Passage } from "./data/authors";
import { lifePage } from "./data/life";

type PageId = "home" | "sources" | "bible" | "life" | string;

type Post = {
  href: string;
  kicker: string;
  title: string;
  excerpt: string;
  image?: "awakening" | "seed";
};

const root = document.querySelector<HTMLElement>("#app");
if (!root) {
  throw new Error("Missing #app root");
}
const app: HTMLElement = root;

const page = document.body.dataset.page ?? "home";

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

function picture(
  name: "awakening" | "seed",
  alt: string,
  className: string,
): HTMLElement {
  const figure = el("picture", className);
  const webp = document.createElement("source");
  webp.type = "image/webp";
  webp.srcset = `/images/${name}-780.webp 780w, /images/${name}.webp 1280w`;
  webp.sizes = "100vw";
  const img = el("img");
  img.src = `/images/${name}.jpg`;
  img.alt = alt;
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
    ["/life.html", "Life, Abundantly", "life"],
    ["/bible.html", "Bible", "bible"],
    ["/sources.html", "Sources", "sources"],
  ];
  for (const [href, label, id] of links) {
    const link = el("a", undefined, label);
    link.href = href;
    if (
      current === id ||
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
      href: "/life.html",
      kicker: "Featured",
      title: lifePage.title,
      excerpt:
        "A fiercer reading of Jesus: full life, edge, resilience, and the will to use what you were given.",
      image: "seed",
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
  if (post.image) {
    const link = el("a", "post-image");
    link.href = post.href;
    link.append(
      picture(
        post.image,
        post.image === "seed"
          ? "A seed of light bursting into gold and crimson branching light"
          : "A lone figure on a dark ridge facing a rising golden sphere",
        "post-picture",
      ),
    );
    article.append(link);
  }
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
  hero.append(
    picture(
      "awakening",
      "A lone figure on a dark ridge facing a rising golden sphere of light",
      "hero-picture",
    ),
  );
  const copy = el("div", "hero-copy");
  copy.append(el("p", "kicker", "The blog"));
  copy.append(el("h1", undefined, "Wake up to the life already in you."));
  copy.append(
    el(
      "p",
      "lede",
      "Passages on the kingdom within, gathered for strength, clarity, and a life used all the way.",
    ),
  );
  hero.append(copy);
  wrap.append(hero);

  const main = el("main", "feed");
  main.append(el("p", "feed-label", "Latest posts"));
  const posts = feedPosts();
  posts.forEach((post, index) => {
    main.append(renderPost(post, index === 0));
  });
  wrap.append(main);
  return wrap;
}

function renderArticleShell(
  kicker: string,
  title: string,
  lede: string,
  image: "awakening" | "seed",
  alt: string,
): { main: HTMLElement; body: HTMLElement } {
  const main = el("main", "article");
  const hero = el("header", "article-hero");
  hero.append(picture(image, alt, "article-picture"));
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
    "awakening",
    "A lone figure on a dark ridge facing a rising golden sphere of light",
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
    "seed",
    "A seed of light bursting into gold and crimson branching light",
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

function render(): void {
  const fragment = document.createDocumentFragment();
  fragment.append(renderHeader(page));

  if (page === "home") {
    fragment.append(renderHome());
  } else if (page === "sources") {
    fragment.append(renderSources());
  } else if (page === "life") {
    fragment.append(renderLife());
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
