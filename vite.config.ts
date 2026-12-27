import { resolve } from "node:path";
import { defineConfig } from "vite";

const pages = [
  "index",
  "life",
  "bible",
  "sources",
  "tolstoy",
  "eckhart",
  "merton",
  "yogananda",
  "thomas",
  "philip",
  "self-realization",
  "yoga-of-jesus",
  "lineage",
  "after-yogananda",
  "watch",
  "read-free",
  "mans-eternal-quest",
  "practice",
];

export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 4173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page, resolve(__dirname, `${page}.html`)]),
      ),
    },
  },
});
