import { ArrowUpDown, ArrowUpRight, LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import {
  productNames,
  productUpdates,
  type ProductId,
} from "../data/productUpdates";
import NoiseCover from "./NoiseCover";

type ProductFilter = "all" | ProductId;

const filters: Array<{ id: ProductFilter; zh: string; en: string }> = [
  { id: "all", zh: "全部", en: "All" },
  { id: "prima", zh: "Prima", en: "Prima" },
  { id: "veriflow", zh: "OxygenVeriflow", en: "OxygenVeriflow" },
  { id: "platform", zh: "Nothing Platform", en: "Nothing Platform" },
];

export default function ProductReleases() {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [descending, setDescending] = useState(true);
  const [view, setView] = useState<"grid" | "list">("grid");

  const visible = useMemo(() => {
    const filtered = filter === "all"
      ? productUpdates
      : productUpdates.filter((item) => item.product === filter);
    return [...filtered].sort((a, b) =>
      descending
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate),
    );
  }, [descending, filter]);

  return (
    <main id="main" className="product-feed-page">
      <section className="container product-feed-hero">
        <p>{locale === "zh" ? "最新资讯" : "Latest news"}</p>
        <h1>{locale === "zh" ? "产品" : "Products"}</h1>
        <p>
          {locale === "zh"
            ? "产品发布、模型接入与能力更新集中在这里。"
            : "Product launches, model access, and capability updates in one place."}
        </p>
      </section>

      <section className="container product-feed-toolbar" aria-label={locale === "zh" ? "产品资讯工具" : "Product news controls"}>
        <div className="product-feed-filters" role="tablist" aria-label={locale === "zh" ? "产品分类" : "Product categories"}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={filter === item.id ? "active" : ""}
              onClick={() => setFilter(item.id)}
            >
              {item[locale]}
            </button>
          ))}
        </div>
        <div className="product-feed-actions">
          <span><SlidersHorizontal aria-hidden="true" />{locale === "zh" ? "筛选" : "Filter"}</span>
          <button
            type="button"
            onClick={() => setDescending((value) => !value)}
            aria-label={locale === "zh" ? "切换排序" : "Toggle sort order"}
          >
            <ArrowUpDown aria-hidden="true" />
            {locale === "zh" ? (descending ? "最新" : "最早") : descending ? "Newest" : "Oldest"}
          </button>
          <button
            type="button"
            className={view === "grid" ? "active" : ""}
            aria-label={locale === "zh" ? "卡片视图" : "Grid view"}
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <LayoutGrid aria-hidden="true" />
          </button>
          <button
            type="button"
            className={view === "list" ? "active" : ""}
            aria-label={locale === "zh" ? "列表视图" : "List view"}
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <Rows3 aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className={`container product-feed-results ${view}`} aria-live="polite">
        {visible.map((item) => (
          <a className="product-release-card" href={item.href} key={item.id}>
            <NoiseCover
              className="product-release-media"
              title={item.title.en}
              label={item.mediaLabel}
              category="product"
              variant={
                item.id === "nothing-platform-astra"
                  ? 2
                  : item.id === "nothing-platform-deepseek-flash-1214"
                    ? 5
                    : 1
              }
            >
              <small>{item.status[locale]}</small>
            </NoiseCover>
            <div className="product-release-copy">
              <p>{productNames[item.product][locale]} <time>{item.date}</time></p>
              <h2>{item.title[locale]}</h2>
              <p>{item.summary[locale]}</p>
              <ArrowUpRight aria-hidden="true" />
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
