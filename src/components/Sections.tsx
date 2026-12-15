import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUp } from "lucide-react";
import type { Localized } from "../data/content";
import { useI18n } from "../i18n";
import HeroArtwork from "./HeroArtwork";
import NoiseCover from "./NoiseCover";
import { siteConfig } from "../config";
import type { CoverCategory } from "../lib/noiseCover";

type Story = {
  title: Localized;
  category: Localized;
  date?: string;
  href: string;
  coverLabel: string;
  coverCategory: CoverCategory;
};

const promptHints = {
  zh: [
    "了解 Ariadne 如何让长推理可回滚",
    "查看 OxygenAI 最新研究进展",
    "比较 Prima 各档套餐与积分",
    "了解 OxygenVeriflow 的年龄区间识别",
    "前往 Nothing Platform 接入 API",
  ],
  en: [
    "See how Ariadne makes long reasoning reversible",
    "Explore the latest OxygenAI research",
    "Compare Prima plans and credits",
    "Learn about OxygenVeriflow age-range detection",
    "Connect an app through Nothing Platform",
  ],
} as const;

const leadStory: Story = {
  title: { zh: "隆重介绍 Ariadne 技术", en: "Introducing Ariadne" },
  category: { zh: "研究", en: "Research" },
  href: "/index/introducing-ariadne/",
  coverLabel: "Ariadne",
  coverCategory: "research",
};

const featureStories: Story[] = [
  {
    title: { zh: "Prima Beta 8 版本更新公告", en: "Prima Beta 8 release notes" },
    category: { zh: "产品", en: "Product" },
    date: "2026年12月14日",
    href: "/news/prima-beta-8/",
    coverLabel: "Beta 8",
    coverCategory: "product",
  },
  {
    title: { zh: "Nothing Platform 已支持 DeepSeek Flash 1214", en: "Nothing Platform supports DeepSeek Flash 1214" },
    category: { zh: "产品", en: "Product" },
    date: "2026年12月15日",
    href: "/news/nothing-platform-deepseek-flash-1214/",
    coverLabel: "DeepSeek",
    coverCategory: "product",
  },
  {
    title: { zh: "Thanatos 开始投入实验", en: "Thanatos enters experimentation" },
    category: { zh: "研究", en: "Research" },
    date: "2026年12月03日",
    href: "/index/thanatos-prometheus/",
    coverLabel: "Thanatos",
    coverCategory: "research",
  },
  {
    title: { zh: "隆重介绍 Mnemosyne 技术", en: "Introducing Mnemosyne" },
    category: { zh: "研究", en: "Research" },
    date: "2026年12月13日",
    href: "/index/introducing-mnemosyne/",
    coverLabel: "Mnemosyne",
    coverCategory: "research",
  },
  {
    title: { zh: "OxygenVeriflow 新增生物年龄区间识别", en: "OxygenVeriflow adds experimental age range detection" },
    category: { zh: "产品", en: "Product" },
    date: "2026年11月30日",
    href: "/news/oxygenveriflow-age-range/",
    coverLabel: "OV",
    coverCategory: "product",
  },
];

const latestUpdates: Story[] = [
  {
    title: { zh: "Nothing Platform 已支持 DeepSeek Flash 1214", en: "Nothing Platform supports DeepSeek Flash 1214" },
    category: { zh: "产品", en: "Product" },
    date: "2026年12月15日",
    href: "/news/nothing-platform-deepseek-flash-1214/",
    coverLabel: "DeepSeek",
    coverCategory: "product",
  },
  {
    title: { zh: "Prima Beta 8 版本更新公告", en: "Prima Beta 8 release notes" },
    category: { zh: "产品", en: "Product" },
    date: "2026年12月14日",
    href: "/news/prima-beta-8/",
    coverLabel: "Beta 8",
    coverCategory: "product",
  },
  {
    title: { zh: "隆重介绍 Ariadne 技术", en: "Introducing Ariadne" },
    category: { zh: "研究", en: "Research" },
    date: "2026年12月14日",
    href: "/index/introducing-ariadne/",
    coverLabel: "Ariadne",
    coverCategory: "research",
  },
  {
    title: { zh: "我们正在建立自己的训练数据集和训练路径", en: "Building our own training datasets and training path" },
    category: { zh: "研究", en: "Research" },
    date: "2026年12月12日",
    href: "/index/building-odysseus-training-path/",
    coverLabel: "Research",
    coverCategory: "research",
  },
  {
    title: { zh: "Nothing Platform (SG) 已支持 GPT 6.3 Astra!", en: "Nothing Platform (SG) now supports GPT 6.3 Astra" },
    category: { zh: "产品", en: "Product" },
    date: "2026年12月11日",
    href: "/news/nothing-platform-gpt-6-3-astra/",
    coverLabel: "Nothing",
    coverCategory: "product",
  },
  {
    title: { zh: "Thanatos 开始投入实验", en: "Thanatos enters experimentation" },
    category: { zh: "研究", en: "Research" },
    date: "2026年12月03日",
    href: "/index/thanatos-prometheus/",
    coverLabel: "Thanatos",
    coverCategory: "research",
  },
  {
    title: { zh: "OxygenVeriflow 新增生物年龄区间识别", en: "OxygenVeriflow adds experimental age range detection" },
    category: { zh: "产品", en: "Product" },
    date: "2026年11月30日",
    href: "/news/oxygenveriflow-age-range/",
    coverLabel: "OV",
    coverCategory: "product",
  },
];

const latestResearch: Story = {
  title: { zh: "隆重介绍 Ariadne 技术", en: "Introducing Ariadne" },
  category: { zh: "研究", en: "Research" },
  date: "2026年12月14日",
  href: "/index/introducing-ariadne/",
  coverLabel: "Ariadne",
  coverCategory: "research",
};

function StoryMeta({ story, locale }: { story: Story; locale: "zh" | "en" }) {
  return (
    <p className="story-meta">
      <span>{story.category[locale]}</span>
      {story.date ? <time>{story.date}</time> : null}
    </p>
  );
}

function Placeholder({
  className = "",
  label,
  category,
}: {
  className?: string;
  label: string;
  category: CoverCategory;
}) {
  return <NoiseCover className={`story-placeholder ${className}`.trim()} label={label} title={label} category={category} />;
}

export function Hero() {
  const { locale } = useI18n();
  const [prompt, setPrompt] = useState("");
  const [hintIndex, setHintIndex] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const promptFormRef = useRef<HTMLFormElement | null>(null);
  const pointerFrameRef = useRef(0);
  const promptReady = prompt.trim().length > 0;

  useEffect(() => () => window.cancelAnimationFrame(pointerFrameRef.current), []);

  useEffect(() => {
    setHintIndex(0);
    setHintVisible(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hideTimer = 0;
    let swapTimer = 0;
    const rotate = () => {
      hideTimer = window.setTimeout(() => {
        setHintVisible(false);
        swapTimer = window.setTimeout(() => {
          setHintIndex((index) => (index + 1) % promptHints[locale].length);
          setHintVisible(true);
          rotate();
        }, 180);
      }, 3200);
    };
    rotate();

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(swapTimer);
    };
  }, [locale]);

  const trackPromptPointer = (event: ReactPointerEvent<HTMLFormElement>) => {
    if (event.pointerType !== "mouse") return;
    const form = event.currentTarget;
    const { clientX, clientY } = event;
    window.cancelAnimationFrame(pointerFrameRef.current);
    pointerFrameRef.current = window.requestAnimationFrame(() => {
      const rect = form.getBoundingClientRect();
      form.style.setProperty("--pointer-x", `${clientX - rect.left}px`);
      form.style.setProperty("--pointer-y", `${clientY - rect.top}px`);
    });
  };

  const resetPromptPointer = () => {
    window.cancelAnimationFrame(pointerFrameRef.current);
    promptFormRef.current?.style.removeProperty("--pointer-x");
    promptFormRef.current?.style.removeProperty("--pointer-y");
  };

  return (
    <section className="hero hero-prompt" id="hero" aria-labelledby="hero-title">
      <HeroArtwork />
      <div className="container">
        <div className="prompt-inner reveal">
          <h1 id="hero-title">{locale === "zh" ? "有什么可以帮忙的？" : "What can I help with?"}</h1>
          <form
            ref={promptFormRef}
            className={`prompt-form${promptReady ? " is-ready" : ""}`}
            onSubmit={(event) => {
              event.preventDefault();
              if (!promptReady) {
                document.getElementById("hero-prompt")?.focus();
                return;
              }
              window.location.assign(siteConfig.productUrl);
            }}
            onPointerMove={trackPromptPointer}
            onPointerLeave={resetPromptPointer}
          >
            <label className="visually-hidden" htmlFor="hero-prompt">
              {locale === "zh" ? "告诉 Prima 你的任务" : "Tell Prima about your task"}
            </label>
            <textarea
              id="hero-prompt"
              name="prompt"
              rows={2}
              autoComplete="off"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />
            {!prompt ? (
              <span
                className={`prompt-example${hintVisible ? " is-visible" : ""}`}
                aria-hidden="true"
              >
                {promptHints[locale][hintIndex]}
              </span>
            ) : null}
            <button
              type="submit"
              aria-label={locale === "zh" ? "发送并前往 Prima" : "Send and open Prima"}
              aria-disabled={!promptReady}
            >
              <ArrowUp aria-hidden="true" strokeWidth={1.8} />
            </button>
          </form>
          <div className="prompt-chips">
            <a href={siteConfig.productUrl} target="_blank" rel="noopener noreferrer">
              {locale === "zh" ? "了解 Prima" : "Explore Prima"}
            </a>
            <a href={siteConfig.productUrl} target="_blank" rel="noopener noreferrer">
              {locale === "zh" ? "与 Prima 对话" : "Talk to Prima"}
            </a>
            <a href="/research/">{locale === "zh" ? "研究" : "Research"}</a>
            <a href={siteConfig.nothingPlatformUrl} target="_blank" rel="noopener noreferrer">
              API 平台
            </a>
            <a href="/model/">{locale === "zh" ? "更多" : "More"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Products() {
  const { locale } = useI18n();
  const leadRef = useRef<HTMLElement | null>(null);
  const sideListRef = useRef<HTMLDivElement | null>(null);
  const [sideScrollable, setSideScrollable] = useState(false);

  useEffect(() => {
    const lead = leadRef.current;
    const sideList = sideListRef.current;
    if (!lead || !sideList) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      if (!window.matchMedia("(min-width: 961px)").matches) {
        sideList.style.removeProperty("max-height");
        setSideScrollable(false);
        return;
      }

      const availableHeight = Math.max(0, window.innerHeight - 108);
      const railHeight = Math.min(lead.getBoundingClientRect().height, availableHeight);
      sideList.style.maxHeight = `${Math.ceil(railHeight)}px`;
      setSideScrollable(sideList.scrollHeight > sideList.clientHeight + 1);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(sync);
    };

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(lead);
    resizeObserver.observe(sideList);
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
    };
  }, [locale]);

  return (
    <section className="home-stories" id="products" aria-labelledby="stories-title">
      <div className="container story-layout">
        <article className="lead-story reveal" ref={leadRef}>
          <a href={leadStory.href}>
            <Placeholder className="lead-story-placeholder" label={leadStory.coverLabel} category={leadStory.coverCategory} />
            <h2 id="stories-title">{leadStory.title[locale]}</h2>
            <StoryMeta story={leadStory} locale={locale} />
          </a>
        </article>
        <div
          className={`story-side-list reveal${sideScrollable ? " has-overflow" : ""}`}
          ref={sideListRef}
          role={sideScrollable ? "region" : undefined}
          tabIndex={sideScrollable ? 0 : undefined}
          aria-label={
            sideScrollable
              ? locale === "zh"
                ? "更多焦点文章"
                : "More featured stories"
              : undefined
          }
        >
          {featureStories.map((story) => (
            <article className="side-story" key={story.title.en}>
              <a href={story.href}>
                <Placeholder className="side-story-placeholder" label={story.coverLabel} category={story.coverCategory} />
                <div>
                  <h3>{story.title[locale]}</h3>
                  <StoryMeta story={story} locale={locale} />
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Model() {
  const { locale } = useI18n();

  return (
    <section className="home-updates" id="model" aria-labelledby="updates-title">
      <div className="container">
        <div className="home-section-head reveal">
          <h2 id="updates-title">{locale === "zh" ? "最新动态" : "Latest updates"}</h2>
          <a href="/news/product-releases/">{locale === "zh" ? "查看更多" : "View all"}</a>
        </div>
        <div className="updates-grid reveal">
          {latestUpdates.map((story) => (
            <article className="update-card" key={`${story.title.en}-${story.date}`}>
              <a href={story.href}>
                <Placeholder className="update-placeholder" label={story.coverLabel} category={story.coverCategory} />
                <div>
                  <h3>{story.title[locale]}</h3>
                  <StoryMeta story={story} locale={locale} />
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  const { locale } = useI18n();

  return (
    <section className="home-research" id="approach" aria-labelledby="research-title">
      <div className="container">
        <div className="home-section-head reveal">
          <h2 id="research-title">{locale === "zh" ? "最新研究" : "Latest research"}</h2>
          <a href="/research/index/">
            {locale === "zh" ? "查看全部" : "View all"}
          </a>
        </div>
        <div className="research-grid reveal">
          <article className="research-card">
            <a href={latestResearch.href}>
              <Placeholder className="research-placeholder" label={latestResearch.coverLabel} category={latestResearch.coverCategory} />
              <div className="research-card-copy">
                <h3>{latestResearch.title[locale]}</h3>
                <StoryMeta story={latestResearch} locale={locale} />
              </div>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { locale } = useI18n();

  return (
    <section className="start-prima" id="about" aria-labelledby="start-prima-title">
      <div className="container reveal">
        <div className="start-prima-panel">
          <h2 id="start-prima-title">{locale === "zh" ? "开始使用 Prima" : "Start using Prima"}</h2>
          <a
            className="button primary"
            href={`${siteConfig.productUrl}download/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {locale === "zh" ? "下载" : "Download"}
          </a>
        </div>
      </div>
    </section>
  );
}
