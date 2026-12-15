import {
  ArrowUpRight,
  ArrowUpDown,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Search,
  Share2,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import {
  productNames,
  productUpdates,
  type ProductId,
} from "../data/productUpdates";

type ProductFilter = "all" | ProductId;

const filters: Array<{ id: ProductFilter; zh: string; en: string }> = [
  { id: "all", zh: "所有", en: "All" },
  { id: "prima", zh: "Prima", en: "Prima" },
  { id: "platform", zh: "Nothing Platform", en: "Nothing Platform" },
  { id: "veriflow", zh: "OxygenVeriflow", en: "OxygenVeriflow" },
];

export default function ReleaseNotes() {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [descending, setDescending] = useState(true);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    const filtered = productUpdates.filter((item) => {
      const matchesProduct = filter === "all" || item.product === filter;
      const searchable = [
        productNames[item.product].zh,
        productNames[item.product].en,
        item.title.zh,
        item.title.en,
        item.summary.zh,
        item.summary.en,
      ].join(" ").toLocaleLowerCase();
      return matchesProduct && (!normalized || searchable.includes(normalized));
    });
    return [...filtered].sort((a, b) =>
      descending
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate),
    );
  }, [descending, filter, query]);

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement("textarea");
      input.value = value;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1800);
  };

  const toggleExpanded = (id: string) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <main id="main" className="release-notes-page">
      <section className="container release-notes-hero">
        <p>{locale === "zh" ? "产品发布" : "Product releases"}</p>
        <h1>{locale === "zh" ? "发布说明" : "Release notes"}</h1>
        <button
          type="button"
          className="release-rss-button"
          onClick={() => copy("https://oxygenai.top/products/release-notes/rss.xml", "rss")}
        >
          {copied === "rss" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied === "rss"
            ? locale === "zh" ? "已复制 RSS 源 URL" : "RSS URL copied"
            : locale === "zh" ? "复制 RSS 源 URL" : "Copy RSS feed URL"}
        </button>
      </section>

      <section className="container release-notes-tools" aria-label={locale === "zh" ? "发布说明工具" : "Release notes controls"}>
        <div className="release-notes-filters" role="tablist" aria-label={locale === "zh" ? "产品分类" : "Product categories"}>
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
        <div className="release-notes-actions">
          <span><SlidersHorizontal aria-hidden="true" />{locale === "zh" ? "筛选" : "Filter"}</span>
          <button type="button" onClick={() => setDescending((value) => !value)}>
            <ArrowUpDown aria-hidden="true" />
            {locale === "zh" ? (descending ? "最新" : "最早") : descending ? "Newest" : "Oldest"}
          </button>
          <label className="release-note-search">
            <span className="visually-hidden">{locale === "zh" ? "搜索发布说明" : "Search release notes"}</span>
            <Search aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale === "zh" ? "搜索" : "Search"}
            />
          </label>
        </div>
      </section>

      <section className="container release-notes-list" aria-live="polite">
        {visible.map((item) => {
          const isExpanded = expanded.includes(item.id);
          const sourceIsExternal = /^https?:\/\//.test(item.href);
          return (
            <article className="release-note-row" key={item.id}>
              <div className="release-note-meta">
                <strong>{productNames[item.product][locale]}</strong>
                <time>{item.date}</time>
                <span>{item.status[locale]}</span>
                <button
                  type="button"
                  onClick={() => copy(`${window.location.origin}/products/release-notes/#${item.id}`, item.id)}
                >
                  {copied === item.id ? <Check aria-hidden="true" /> : <Share2 aria-hidden="true" />}
                  {copied === item.id
                    ? locale === "zh" ? "已复制" : "Copied"
                    : locale === "zh" ? "分享" : "Share"}
                </button>
              </div>
              <div className="release-note-body">
                <h2>{item.title[locale]}</h2>
                <p>{item.summary[locale]}</p>
                {isExpanded ? <p>{item.detail[locale]}</p> : null}
                <button
                  type="button"
                  className={isExpanded ? "is-expanded" : ""}
                  aria-expanded={isExpanded}
                  onClick={() => toggleExpanded(item.id)}
                >
                  {isExpanded
                    ? locale === "zh" ? "收起" : "Show less"
                    : locale === "zh" ? "显示更多" : "Show more"}
                  <ChevronDown aria-hidden="true" />
                </button>
              </div>
              <a
                className="release-note-source"
                href={item.href}
                target={sourceIsExternal ? "_blank" : undefined}
                rel={sourceIsExternal ? "noopener noreferrer" : undefined}
              >
                {sourceIsExternal
                  ? locale === "zh" ? "查看来源" : "View source"
                  : locale === "zh" ? "阅读全文" : "Read article"}
                {sourceIsExternal
                  ? <ExternalLink aria-hidden="true" />
                  : <ArrowUpRight aria-hidden="true" />}
              </a>
            </article>
          );
        })}
        {visible.length === 0 ? (
          <p className="release-notes-empty">
            {locale === "zh" ? "没有匹配的发布说明。" : "No release notes match this search."}
          </p>
        ) : null}
      </section>
    </main>
  );
}
