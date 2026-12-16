import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Lora 拉丁字面自托管（标题里的西文，如 OxygenDCM N1）；中文标题走系统衬线回退。
// --font-display 早就声明了 Lora，但此前从未加载，等于没生效。
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import type { PageKey } from "./components/Chrome";
import { I18nProvider } from "./i18n";
import OfflineBanner from "./components/OfflineBanner";
import { createPageTree } from "./pageRegistry";
import "./site.css";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing #root element");
}

const pageId = (document.body.dataset.page ?? "home") as PageKey;

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <OfflineBanner />
      {createPageTree(pageId)}
    </I18nProvider>
  </StrictMode>,
);
