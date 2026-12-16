import App from "./App";
import PageApp from "./PageApp";
import type { PageKey } from "./components/Chrome";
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

export function createPageTree(pageId: PageKey) {
  if (pageId === "home") return <App />;
  return (
    <PageApp active={pageId}>
      {pageMap[pageId] ?? <App />}
    </PageApp>
  );
}
