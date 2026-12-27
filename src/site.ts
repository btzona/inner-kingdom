import "./style.css";
import { authors, type Author, type Passage } from "./data/authors";
import { lifePage } from "./data/life";

type PageId = "home" | "sources" | "bible" | "life" | string;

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

function renderHeader(current: PageId): HTMLElement {
  const header = el("header", "site-header");
  const brand = el("a", "brand");
  brand.href = "/";
  brand.append(el("span", "brand-mark"), el("span", "brand-name", "The Kingdom Within"));

  const nav = el("nav", "site-nav");
  nav.setAttribute("aria-label", "Primary");
  const links: Array<[string, string, PageId]> = [
    ["/", "Home", "home"],
    ["/life.html", "Life, Abundantly", "life"],
    ["/bible.html", "Core Bible Passages", "bible"],
    ["/sources.html", "Sources", "sources"],
  ];
  for (const [href, label, id] of links) {
    const link = el("a", undefined, label);
    link.href = href;
    if (current === id || (id === "sources" && authors.some((author) => author.id === current && author.id !== "bible"))) {
      link.setAttribute("aria-current", "page");
    }
    nav.append(link);
  }

  header.append(brand, nav);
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

function renderAuthorPage(author: Author): HTMLElement {
  const main = el("main", "page");
  const intro = el("header", "page-intro");
  intro.append(el("p", "kicker", author.id === "bible" ? "Scripture" : "Source"));
  intro.append(el("h1", undefined, author.name));
  intro.append(el("p", "lede", author.intro));
  main.append(intro);
  author.passages.forEach((passage, index) => {
    main.append(renderPassage(passage, index));
  });
  return main;
}

function renderHome(): HTMLElement {
  const main = el("main", "page home");
  const hero = el("header", "hero");
  const heroCopy = el("div", "hero-copy");
  heroCopy.append(el("p", "kicker", "A reading room"));
  heroCopy.append(el("h1", undefined, "The inward teaching, read straight."));
  hero.append(
    heroCopy,
    el(
      "p",
      "lede",
      "Quotes and passages on the kingdom within, the spark of the soul, and a life lived at full strength. Start with the page that matches what you need today.",
    ),
  );
  main.append(hero);

  const featured = el("section", "feature-band");
  const featureLink = el("a", "feature-link");
  featureLink.href = "/life.html";
  featureLink.append(el("p", "kicker", "New"));
  featureLink.append(el("h2", undefined, "Life, Abundantly"));
  featureLink.append(
    el(
      "p",
      undefined,
      "A fiercer reading of Jesus: full life, edge, resilience, and the will to use what you were given.",
    ),
  );
  featured.append(featureLink);
  main.append(featured);

  const list = el("ol", "index-list");
  const entries: Array<[string, string, string]> = [
    ["/bible.html", "Core Bible Passages", "Sermon on the Mount, John, the kingdom parables, Ecclesiastes, Psalms, and 1 John."],
    ...authors
      .filter((author) => author.id !== "bible")
      .map((author) => [`/${author.id}.html`, author.name, author.intro] as [string, string, string]),
  ];
  entries.forEach(([href, title, blurb], index) => {
    const item = el("li");
    const link = el("a");
    link.href = href;
    link.append(el("span", "index-num", String(index + 1).padStart(2, "0")));
    const copy = el("span", "index-copy");
    copy.append(el("strong", undefined, title), el("span", undefined, blurb));
    link.append(copy);
    item.append(link);
    list.append(item);
  });
  main.append(list);
  return main;
}

function renderSources(): HTMLElement {
  const main = el("main", "page");
  const intro = el("header", "page-intro");
  intro.append(el("p", "kicker", "Index"));
  intro.append(el("h1", undefined, "Sources"));
  intro.append(
    el(
      "p",
      "lede",
      "Six readers of the inward teaching. Each page keeps the original passages and attributions.",
    ),
  );
  main.append(intro);

  const list = el("ol", "index-list");
  authors
    .filter((author) => author.id !== "bible")
    .forEach((author, index) => {
      const item = el("li");
      const link = el("a");
      link.href = `/${author.id}.html`;
      link.append(el("span", "index-num", String(index + 1).padStart(2, "0")));
      const copy = el("span", "index-copy");
      copy.append(el("strong", undefined, author.name), el("span", undefined, author.intro));
      link.append(copy);
      item.append(link);
      list.append(item);
    });
  main.append(list);
  return main;
}

function renderLife(): HTMLElement {
  const main = el("main", "page life");
  const intro = el("header", "page-intro");
  intro.append(el("p", "kicker", lifePage.kicker));
  intro.append(el("h1", undefined, lifePage.title));
  intro.append(el("p", "lede", lifePage.intro));
  main.append(intro);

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
    main.append(block);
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
      const missing = el("main", "page");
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
