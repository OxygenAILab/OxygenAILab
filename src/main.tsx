import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Lora 拉丁字面自托管（标题里的西文，如 OxygenDCM N1）；中文标题走系统衬线回退。
// --font-display 早就声明了 Lora，但此前从未加载，等于没生效。
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import App from "./App";
import PageApp from "./PageApp";
import type { PageKey } from "./components/Chrome";
import { I18nProvider } from "./i18n";
import About from "./components/About";
import ModelPage from "./components/ModelPage";
import Careers from "./components/Careers";
import CareerSearch from "./components/CareerSearch";
import CareerDetail from "./components/CareerDetail";
import Research from "./components/Research";
import ResearchIndex from "./components/ResearchIndex";
import Tanatos from "./components/Tanatos";
import ThanatosArticle from "./components/ThanatosArticle";
import MnemosyneArticle from "./components/MnemosyneArticle";
import AriadneArticle from "./components/AriadneArticle";
import PrimaBeta8Article from "./components/PrimaBeta8Article";
import OdysseusTrainingPathArticle from "./components/OdysseusTrainingPathArticle";
import ProductUpdateArticle from "./components/ProductUpdateArticle";
import {
  AstraAnnouncementArticle,
  DeepSeekFlash1214Article,
} from "./components/ModelAnnouncementArticle";
import Progress from "./components/Progress";
import News from "./components/News";
import ProductReleases from "./components/ProductReleases";
import ReleaseNotes from "./components/ReleaseNotes";
import CompanyAnnouncements from "./components/CompanyAnnouncements";
import Developers from "./components/Developers";
import Contact from "./components/Contact";
import Privacy from "./components/Privacy";
import Terms from "./components/Terms";
import OfflineBanner from "./components/OfflineBanner";
import "./site.css";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing #root element");
}

const pageId = (document.body.dataset.page ?? "home") as PageKey;

const pageMap: Partial<Record<PageKey, React.ReactNode>> = {
  about: <About />,
  model: <ModelPage />,
  careers: <Careers />,
  "career-search": <CareerSearch />,
  "career-detail": <CareerDetail />,
  research: <Research />,
  "research-index": <ResearchIndex />,
  tanatos: <Tanatos />,
  "thanatos-article": <ThanatosArticle />,
  "mnemosyne-article": <MnemosyneArticle />,
  "ariadne-article": <AriadneArticle />,
  "prima-beta-8": <PrimaBeta8Article />,
  "odysseus-training-path": <OdysseusTrainingPathArticle />,
  "nothing-platform-astra": <AstraAnnouncementArticle />,
  "nothing-platform-deepseek-1214": <DeepSeekFlash1214Article />,
  "oxygenveriflow-age-range": <ProductUpdateArticle kind="oxygenveriflow-age-range" />,
  "prima-public-beta": <ProductUpdateArticle kind="prima-public-beta" />,
  "prima-beta-test": <ProductUpdateArticle kind="prima-beta-test" />,
  "prima-beta-research": <ProductUpdateArticle kind="prima-beta-research" />,
  "sparkplan-primaplan-pricing": <ProductUpdateArticle kind="sparkplan-primaplan-pricing" />,
  progress: <Progress />,
  news: <News />,
  "product-releases": <ProductReleases />,
  "release-notes": <ReleaseNotes />,
  "company-announcements": <CompanyAnnouncements />,
  developers: <Developers />,
  contact: <Contact />,
  privacy: <Privacy />,
  terms: <Terms />,
};

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <OfflineBanner />
      {pageId === "home" ? <App /> : <PageApp active={pageId}>{pageMap[pageId] ?? <App />}</PageApp>}
    </I18nProvider>
  </StrictMode>,
);
