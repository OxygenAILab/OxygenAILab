import { ArrowUpDown, LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import type { Localized } from "../data/content";
import NoiseCover from "./NoiseCover";
import type { CoverCategory } from "../lib/noiseCover";
import { productUpdates } from "../data/productUpdates";

type NewsCategory = "company" | "research" | "product";
type Filter = "all" | NewsCategory;
type Story = {
  id: string;
  date: string;
  sortDate: string;
  category: NewsCategory;
  title: Localized;
  href: string;
  coverLabel: string;
  coverCategory: CoverCategory;
};

const categories: Array<{ id: Filter; label: Localized }> = [
  { id: "company", label: { zh: "公司", en: "Company" } },
  { id: "research", label: { zh: "研究", en: "Research" } },
  { id: "product", label: { zh: "产品", en: "Product" } },
  { id: "all", label: { zh: "全部", en: "All" } },
];

const editorialStories: Story[] = [
  {
    id: "organization-update",
    date: "2026年12月13日",
    sortDate: "2026-12-13",
    category: "company",
    title: { zh: "OxygenAI 完成公司与实验室的双层组织结构", en: "OxygenAI formalizes its company and lab structure" },
    href: "/about/",
    coverLabel: "OxygenAI",
    coverCategory: "company",
  },
  {
    id: "careers-update",
    date: "2026年12月13日",
    sortDate: "2026-12-13",
    category: "company",
    title: { zh: "OxygenAI 开放 11 个职位方向", en: "OxygenAI opens 11 role directions" },
    href: "/careers/search/",
    coverLabel: "Careers",
    coverCategory: "company",
  },
  {
    id: "site-update",
    date: "2026年12月13日",
    sortDate: "2026-12-12",
    category: "company",
    title: { zh: "官网完成产品、研究与公司信息架构更新", en: "The site updates its product, research, and company structure" },
    href: "/news/product-releases/",
    coverLabel: "Updates",
    coverCategory: "company",
  },
  {
    id: "mnemosyne",
    date: "2026年12月13日",
    sortDate: "2026-12-13",
    category: "research",
    title: { zh: "隆重介绍 Mnemosyne 技术", en: "Introducing Mnemosyne" },
    href: "/index/introducing-mnemosyne/",
    coverLabel: "Mnemosyne",
    coverCategory: "research",
  },
  {
    id: "thanatos",
    date: "2026年12月13日",
    sortDate: "2026-12-13",
    category: "research",
    title: { zh: "Thanatos 已投入实验", en: "Thanatos enters experimentation" },
    href: "/index/thanatos-prometheus/",
    coverLabel: "Thanatos",
    coverCategory: "research",
  },
  {
    id: "training-data",
    date: "2026年12月12日",
    sortDate: "2026-12-12",
    category: "research",
    title: { zh: "我们正在建立自己的训练数据集和训练路径", en: "Building our own training datasets and training path" },
    href: "/index/building-odysseus-training-path/",
    coverLabel: "Research",
    coverCategory: "research",
  },
];

const productStories: Story[] = productUpdates.map((item) => ({
  id: `product-${item.id}`,
  date: item.date,
  sortDate: item.sortDate,
  category: "product",
  title: item.title,
  href: item.href,
  coverLabel: item.mediaLabel,
  coverCategory: "product",
}));

const stories: Story[] = [...editorialStories, ...productStories];

export default function CompanyAnnouncements() {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<Filter>("company");
  const [descending, setDescending] = useState(true);
  const [view, setView] = useState<"feature" | "list">("feature");

  const visible = useMemo(() => {
    const filtered = filter === "all" ? stories : stories.filter((story) => story.category === filter);
    return [...filtered].sort((a, b) =>
      descending ? b.sortDate.localeCompare(a.sortDate) : a.sortDate.localeCompare(b.sortDate),
    );
  }, [descending, filter]);

  const [lead, ...rest] = visible;

  return (
    <main id="main" className="company-news-page">
      <section className="container company-news-hero">
        <p>{locale === "zh" ? "OxygenAI" : "OxygenAI"}</p>
        <h1>{locale === "zh" ? "最新动态" : "Latest updates"}</h1>
      </section>

      <section className="container company-news-toolbar" aria-label={locale === "zh" ? "公司动态工具栏" : "Company news controls"}>
        <div className="company-news-filters" role="tablist" aria-label={locale === "zh" ? "动态分类" : "Update categories"}>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={filter === category.id}
              className={filter === category.id ? "active" : ""}
              onClick={() => setFilter(category.id)}
            >
              {category.label[locale]}
            </button>
          ))}
        </div>
        <div className="company-news-actions">
          <span><SlidersHorizontal aria-hidden="true" />{locale === "zh" ? "筛选" : "Filter"}</span>
          <button type="button" onClick={() => setDescending((value) => !value)}>
            <ArrowUpDown aria-hidden="true" />
            {locale === "zh" ? (descending ? "最新" : "最早") : descending ? "Newest" : "Oldest"}
          </button>
          <button
            type="button"
            className={view === "feature" ? "active" : ""}
            aria-label={locale === "zh" ? "聚焦视图" : "Feature view"}
            onClick={() => setView("feature")}
          >
            <LayoutGrid aria-hidden="true" />
          </button>
          <button
            type="button"
            className={view === "list" ? "active" : ""}
            aria-label={locale === "zh" ? "列表视图" : "List view"}
            onClick={() => setView("list")}
          >
            <Rows3 aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className={`container company-news-feed ${view}`} aria-live="polite">
        {lead ? (
          view === "feature" ? (
            <div className="company-news-lead-layout">
              <a className="company-news-lead" href={lead.href}>
                <NoiseCover title={lead.title.en} label={lead.coverLabel} category={lead.coverCategory} />
                <h2>{lead.title[locale]}</h2>
                <p>{categories.find((item) => item.id === lead.category)?.label[locale]} <time>{lead.date}</time></p>
              </a>
              <div className="company-news-side">
                {rest.slice(0, 2).map((story) => (
                  <a key={story.id} href={story.href}>
                    <NoiseCover title={story.title.en} label={story.coverLabel} category={story.coverCategory} />
                    <h3>{story.title[locale]}</h3>
                    <p>{categories.find((item) => item.id === story.category)?.label[locale]} <time>{story.date}</time></p>
                  </a>
                ))}
              </div>
            </div>
          ) : null
        ) : null}

        {(view === "list" ? visible : rest.slice(2)).map((story) => (
          <a className="company-news-row" href={story.href} key={story.id}>
            <NoiseCover title={story.title.en} label={story.coverLabel} category={story.coverCategory} />
            <div>
              <h2>{story.title[locale]}</h2>
              <p>{categories.find((item) => item.id === story.category)?.label[locale]} <time>{story.date}</time></p>
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
