import { renderToStaticMarkup } from "react-dom/server";
import type { PageKey } from "../components/Chrome";
import OfflineBanner from "../components/OfflineBanner";
import { I18nProvider } from "../i18n";
import { createPageTree } from "../pageRegistry";

export function renderPage(pageId: PageKey) {
  return renderToStaticMarkup(
    <I18nProvider>
      <OfflineBanner />
      {createPageTree(pageId)}
    </I18nProvider>,
  );
}
