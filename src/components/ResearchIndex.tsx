import { useMemo, useState } from "react";
import { ArrowUpDown, LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import { useI18n } from "../i18n";
import type { Localized } from "../data/content";

type ResearchType = "all" | "publication" | "conclusion" | "milestone" | "release";
type ResearchEntry = {
  date: string;
  type: Exclude<ResearchType, "all">;
  title: Localized;
  copy: Localized;
  href: string;
};

const typeLabels: Record<ResearchType, Localized> = {
  all: { zh: "全部", en: "All" },
  publication: { zh: "出版", en: "Publication" },
  conclusion: { zh: "结论", en: "Conclusion" },
  milestone: { zh: "里程碑", en: "Milestone" },
  release: { zh: "发布", en: "Release" },
};

const entries: ResearchEntry[] = [
  {
    date: "2026.12.14",
    type: "publication",
    title: { zh: "隆重介绍 Ariadne 技术", en: "Introducing Ariadne" },
    copy: { zh: "把长推理切成可提交、可判分、可回滚的段，并用两套任务检验收益边界。", en: "Turning long reasoning into commit-ready, scored, rollback-capable segments and testing where the gains hold." },
    href: "/index/introducing-ariadne/",
  },
  {
    date: "2026.12.13",
    type: "publication",
    title: { zh: "隆重介绍 Mnemosyne 技术", en: "Introducing Mnemosyne" },
    copy: { zh: "从 500 题实验重新理解记忆的检索单位、作答协议与存储边界。", en: "Revisiting retrieval units, answer protocols, and storage boundaries through 500-question experiments." },
    href: "/index/introducing-mnemosyne/",
  },
  {
    date: "2026.12.12",
    type: "milestone",
    title: { zh: "我们正在建立自己的训练数据集和训练路径", en: "Building our own training datasets and training path" },
    copy: { zh: "围绕长任务、工具调用和上下文连续性建立数据与训练路线。", en: "Building data and training routes around long tasks, tool use, and context continuity." },
    href: "/progress/",
  },
  {
    date: "2026.12.11",
    type: "release",
    title: { zh: "Prima 公测即将开始", en: "Prima public beta is opening soon" },
    copy: { zh: "Prima 将进入公开测试阶段，开放真实长任务与 Agent 工作流验证。", en: "Prima enters public beta for real long-task and agent-workflow validation." },
    href: "https://prima.oxygenai.top/",
  },
  {
    date: "2026.12.03",
    type: "conclusion",
    title: { zh: "Thanatos 开始投入实验", en: "Thanatos enters experimentation" },
    copy: { zh: "Thanatos 从架构讨论进入实验阶段，开始验证可靠性、边界与长任务表现。", en: "Thanatos moves from architecture discussion into experiments on reliability, boundaries, and long tasks." },
    href: "/index/thanatos-prometheus/",
  },
  {
    date: "2026.11.30",
    type: "release",
    title: { zh: "OxygenVeriflow 新增生物年龄区间识别", en: "OxygenVeriflow adds biological age-range detection" },
    copy: { zh: "新增面向合规场景的年龄区间识别能力与验证流程。", en: "Adds age-range detection and validation for compliance-oriented scenarios." },
    href: "/developers/",
  },
  {
    date: "2026.11.21",
    type: "publication",
    title: { zh: "Mnemosyne 技术说明", en: "Mnemosyne technical note" },
    copy: { zh: "记录 Mnemosyne 在分层记忆和跨会话连续性上的当前设计。", en: "Documents the current Mnemosyne design for layered memory and cross-session continuity." },
    href: "/progress/#mnemosyne",
  },
];

export default function ResearchIndex() {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<ResearchType>("all");
  const [descending, setDescending] = useState(true);
  const [view, setView] = useState<"list" | "grid">("list");

  const visible = useMemo(() => {
    const filtered = filter === "all" ? entries : entries.filter((entry) => entry.type === filter);
    return [...filtered].sort((a, b) =>
      descending ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    );
  }, [descending, filter]);

  return (
    <main id="main" className="research-index-page">
      <section className="container research-index-hero">
        <h1>{locale === "zh" ? "研究" : "Research"}</h1>
        <div className="research-index-tools">
          <div className="research-index-filters" role="tablist" aria-label={locale === "zh" ? "研究分类" : "Research categories"}>
            {(Object.keys(typeLabels) as ResearchType[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={filter === key ? "active" : ""}
                onClick={() => setFilter(key)}
              >
                {typeLabels[key][locale]}
              </button>
            ))}
          </div>
          <div className="research-index-actions">
            <span><SlidersHorizontal aria-hidden="true" />{locale === "zh" ? "筛选" : "Filter"}</span>
            <button type="button" onClick={() => setDescending((value) => !value)}>
              <ArrowUpDown aria-hidden="true" />
              {locale === "zh" ? (descending ? "最新" : "最早") : descending ? "Newest" : "Oldest"}
            </button>
            <button type="button" aria-label={locale === "zh" ? "列表视图" : "List view"} onClick={() => setView("list")} className={view === "list" ? "active" : ""}>
              <Rows3 aria-hidden="true" />
            </button>
            <button type="button" aria-label={locale === "zh" ? "卡片视图" : "Card view"} onClick={() => setView("grid")} className={view === "grid" ? "active" : ""}>
              <LayoutGrid aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className={`container research-index-results ${view}`} aria-live="polite">
        {visible.map((entry) => (
          <a className="research-index-row" href={entry.href} key={`${entry.date}-${entry.title.en}`}>
            <div className="research-index-meta">
              <span>{typeLabels[entry.type][locale]}</span>
              <time>{entry.date}</time>
            </div>
            <div className="research-index-copy">
              <h2>{entry.title[locale]}</h2>
              <p>{entry.copy[locale]}</p>
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
