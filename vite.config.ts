import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { resolve } from "node:path";

const careerPageIds = [
  "agent-product-lead",
  "backend-core",
  "platform-api",
  "frontend",
  "art-modeling",
  "sales",
  "customer-success",
  "technical-ops",
  "lab-model-lead",
  "lab-training-inference",
  "lab-evaluation-alignment",
];

function prettyRouteRedirects(): Plugin {
  const redirect = (req: { url?: string }, res: { statusCode: number; setHeader: (name: string, value: string) => void; end: () => void }, next: () => void) => {
    if (!req.url) return next();
    const url = new URL(req.url, "http://localhost");
    const redirects = new Map([
      ["/research/index", "/research/index/"],
      ["/index/introducing-clio-tanatos", "/index/introducing-clio-tanatos/"],
      ["/index/thanatos-prometheus", "/index/thanatos-prometheus/"],
      ["/index/introducing-mnemosyne", "/index/introducing-mnemosyne/"],
      ["/index/introducing-ariadne", "/index/introducing-ariadne/"],
      ["/index/building-odysseus-training-path", "/index/building-odysseus-training-path/"],
      ["/news/prima-beta-8", "/news/prima-beta-8/"],
      ["/news/nothing-platform-gpt-6-3-astra", "/news/nothing-platform-gpt-6-3-astra/"],
      ["/news/nothing-platform-deepseek-flash-1214", "/news/nothing-platform-deepseek-flash-1214/"],
      ["/news/oxygenveriflow-age-range", "/news/oxygenveriflow-age-range/"],
      ["/news/prima-public-beta", "/news/prima-public-beta/"],
      ["/news/prima-beta-test", "/news/prima-beta-test/"],
      ["/news/prima-beta-research", "/news/prima-beta-research/"],
      ["/news/sparkplan-primaplan-pricing", "/news/sparkplan-primaplan-pricing/"],
      ["/news/product-releases", "/news/product-releases/"],
      ["/products/release-notes", "/products/release-notes/"],
      ["/news/company-announcements", "/news/company-announcements/"],
      ["/careers/search", "/careers/search/"],
      ...careerPageIds.map((id) => [`/careers/${id}`, `/careers/${id}/`] as const),
    ]);
    const target = redirects.get(url.pathname);
    if (!target) return next();
    res.statusCode = 308;
    res.setHeader("Location", `${target}${url.search}`);
    res.end();
  };

  return {
    name: "pretty-route-trailing-slash",
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

export default defineConfig({
  plugins: [react(), prettyRouteRedirects()],
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about/index.html"),
        model: resolve(__dirname, "model/index.html"),
        careers: resolve(__dirname, "careers/index.html"),
        careerSearch: resolve(__dirname, "careers/search/index.html"),
        ...Object.fromEntries(
          careerPageIds.map((id) => [
            `career-${id}`,
            resolve(__dirname, `careers/${id}/index.html`),
          ]),
        ),
        news: resolve(__dirname, "news/index.html"),
        productReleases: resolve(__dirname, "news/product-releases/index.html"),
        companyAnnouncements: resolve(__dirname, "news/company-announcements/index.html"),
        releaseNotes: resolve(__dirname, "products/release-notes/index.html"),
        research: resolve(__dirname, "research/index.html"),
        researchIndex: resolve(__dirname, "research/index/index.html"),
        tanatos: resolve(__dirname, "index/introducing-clio-tanatos/index.html"),
        thanatosArticle: resolve(__dirname, "index/thanatos-prometheus/index.html"),
        mnemosyneArticle: resolve(__dirname, "index/introducing-mnemosyne/index.html"),
        ariadneArticle: resolve(__dirname, "index/introducing-ariadne/index.html"),
        odysseusTrainingPath: resolve(__dirname, "index/building-odysseus-training-path/index.html"),
        primaBeta8: resolve(__dirname, "news/prima-beta-8/index.html"),
        astraAnnouncement: resolve(__dirname, "news/nothing-platform-gpt-6-3-astra/index.html"),
        deepSeek1214Announcement: resolve(__dirname, "news/nothing-platform-deepseek-flash-1214/index.html"),
        oxygenveriflowAgeRange: resolve(__dirname, "news/oxygenveriflow-age-range/index.html"),
        primaPublicBeta: resolve(__dirname, "news/prima-public-beta/index.html"),
        primaBetaTest: resolve(__dirname, "news/prima-beta-test/index.html"),
        primaBetaResearch: resolve(__dirname, "news/prima-beta-research/index.html"),
        sparkplanPrimaplanPricing: resolve(__dirname, "news/sparkplan-primaplan-pricing/index.html"),
        progress: resolve(__dirname, "progress/index.html"),
        developers: resolve(__dirname, "developers/index.html"),
        contact: resolve(__dirname, "contact/index.html"),
        privacy: resolve(__dirname, "privacy/index.html"),
        terms: resolve(__dirname, "terms/index.html"),
      },
    },
  },
});
