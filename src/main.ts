import "./style.css";
import { authors, type Author } from "./data/authors";

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("Missing #app root");
}

const app: HTMLDivElement = root;

function currentFilter(): string {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash === "all") {
    return "all";
  }
  return authors.some((author) => author.id === hash) ? hash : "all";
}

function visibleAuthors(filter: string): Author[] {
  if (filter === "all") {
    return authors;
  }
  return authors.filter((author) => author.id === filter);
}

function renderNav(filter: string): HTMLElement {
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Sections");

  const heading = document.createElement("p");
  heading.textContent = "Jump to a section:";
  nav.append(heading);

  const list = document.createElement("ul");

  const allItem = document.createElement("li");
  const allLink = document.createElement("a");
  allLink.href = "#all";
  allLink.textContent = "All";
  if (filter === "all") {
    allLink.setAttribute("aria-current", "page");
  }
  allItem.append(allLink);
  list.append(allItem);

  for (const author of authors) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${author.id}`;
    link.textContent = author.name;
    if (filter === author.id) {
      link.setAttribute("aria-current", "page");
    }
    item.append(link);
    list.append(item);
  }

  nav.append(list);
  return nav;
}

function renderAuthor(author: Author): HTMLElement {
  const section = document.createElement("section");
  section.id = author.id;

  const heading = document.createElement("h2");
  heading.textContent = author.name;
  section.append(heading);

  const intro = document.createElement("p");
  intro.textContent = author.intro;
  section.append(intro);

  for (const passage of author.passages) {
    const quote = document.createElement("blockquote");
    const text = document.createElement("p");
    text.textContent = passage.text;
    const cite = document.createElement("cite");
    cite.textContent = passage.source;
    quote.append(text, cite);
    section.append(quote);
  }

  return section;
}

function render(): void {
  const filter = currentFilter();
  const fragment = document.createDocumentFragment();

  const header = document.createElement("header");
  const title = document.createElement("h1");
  title.textContent = "The Kingdom Within";
  const lead = document.createElement("p");
  lead.textContent =
    "Quotes and short passages on the inward teachings of Jesus, gathered from six sources, with a section of core Bible passages. The emphasis is direct seeing: the kingdom, the spark, and the true self as something to be recognized, not merely believed.";
  header.append(title, lead);
  fragment.append(header, renderNav(filter));

  const main = document.createElement("main");
  for (const author of visibleAuthors(filter)) {
    main.append(renderAuthor(author));
  }
  fragment.append(main);

  const footer = document.createElement("footer");
  const note = document.createElement("p");
  note.textContent =
    "Passages are quoted from the named translations and works. Public-domain translations are used where available.";
  footer.append(note);
  fragment.append(footer);

  app.replaceChildren(fragment);
}

window.addEventListener("hashchange", render);
render();
