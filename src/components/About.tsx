import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../config";
import { useI18n } from "../i18n";
import type { Localized } from "../data/content";
import NoiseCover from "./NoiseCover";
import type { CoverCategory } from "../lib/noiseCover";

type WorkStory = {
  title: Localized;
  meta: Localized;
  href: string;
  coverLabel: string;
  coverCategory: CoverCategory;
};

const workStories: WorkStory[] = [
  {
    title: { zh: "Nothing Platform 已支持 DeepSeek Flash 1214", en: "Nothing Platform supports DeepSeek Flash 1214" },
    meta: { zh: "产品 · 2026年12月15日", en: "Product · 15 Dec 2026" },
    href: "/news/nothing-platform-deepseek-flash-1214/",
    coverLabel: "DeepSeek",
    coverCategory: "product",
  },
  {
    title: { zh: "隆重介绍 Ariadne 技术", en: "Introducing Ariadne" },
    meta: { zh: "研究 · 2026年12月14日", en: "Research · 14 Dec 2026" },
    href: "/index/introducing-ariadne/",
    coverLabel: "Ariadne",
    coverCategory: "research",
  },
  {
    title: { zh: "我们正在建立自己的训练数据集和训练路径", en: "Building our own training datasets and training path" },
    meta: { zh: "研究 · 2026年12月12日", en: "Research · 12 Dec 2026" },
    href: "/index/building-odysseus-training-path/",
    coverLabel: "Odysseus",
    coverCategory: "research",
  },
];

export default function About() {
  const { locale } = useI18n();

  return (
    <main id="main" className="about-openai-page">
      <section className="container about-openai-hero">
        <p>{locale === "zh" ? "公司" : "Company"}</p>
        <h1>{locale === "zh" ? "简介" : "About"}</h1>
        <h2>
          {locale === "zh"
            ? "OxygenAI 是一家前沿智能体与模型架构研究与部署公司。我们的使命是构建开放和强大的 AGI。"
            : "OxygenAI is a company researching and deploying frontier agent and model architectures. Our mission is to build open and capable AGI."}
        </h2>
      </section>

      <section className="container about-vision">
        <div>
          <h2>{locale === "zh" ? "我们对 AGI 未来的愿景" : "Our vision for AGI"}</h2>
          <p>{locale === "zh" ? "我们的使命是构建开放和强大的 AGI。" : "Our mission is to build open and capable AGI."}</p>
          <p>{locale === "zh" ? "我们致力于构建开放且强大的 AGI。我们相信，我们的工作可以极大地提高人类生产力。" : "We are committed to open, capable AGI that can greatly expand human productivity."}</p>
          <div className="about-actions">
            <a className="button primary" href="/research/">{locale === "zh" ? "了解研究概览" : "Research overview"} <ArrowRight aria-hidden="true" /></a>
            <a className="button ghost" href="/privacy/">{locale === "zh" ? "我们的政策" : "Our policies"}</a>
          </div>
        </div>
        <figure>
          <div className="about-image-placeholder" aria-hidden="true" />
          <figcaption>{locale === "zh" ? "图片占位" : "Image placeholder"}</figcaption>
        </figure>
      </section>

      <section className="container about-vision about-vision--statement">
        <figure>
          <div className="about-image-placeholder" aria-hidden="true" />
          <figcaption>{locale === "zh" ? "图片占位" : "Image placeholder"}</figcaption>
        </figure>
        <div>
          <h2>{locale === "zh" ? "开放、强大的 AGI" : "Open, capable AGI"}</h2>
          <p>{locale === "zh" ? "我们致力于构建开放且强大的 AGI。我们相信，我们的工作可以极大地提高人类生产力。" : "We are committed to open, capable AGI that greatly expands human productivity."}</p>
        </div>
      </section>

      <section className="container about-jobs">
        <div>
          <h2>{locale === "zh" ? "OxygenAI 工作机会" : "Careers at OxygenAI"}</h2>
          <p>{locale === "zh" ? "我们不唯学历。开放、包容才能帮助我们构建同样风格的智能。" : "We do not screen by credentials alone. Openness and inclusion help us build intelligence in the same style."}</p>
          <a className="button ghost" href="/careers/search/">{locale === "zh" ? "查看全部工作机会" : "View all open roles"} <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="about-image-placeholder" aria-hidden="true" />
      </section>

      <section className="container about-further">
        <header>
          <h2>{locale === "zh" ? "进一步了解我们的工作" : "Explore our work"}</h2>
          <div><span>{locale === "zh" ? "研究" : "Research"}</span><span>{locale === "zh" ? "产品" : "Product"}</span></div>
        </header>
        <div className="about-work-grid">
          {workStories.map((story) => (
            <a href={story.href} key={story.href}>
              <NoiseCover
                className="about-work-placeholder"
                title={story.title.en}
                label={story.coverLabel}
                category={story.coverCategory}
              />
              <h3>{story.title[locale]}</h3>
              <p>{story.meta[locale]}</p>
            </a>
          ))}
        </div>
        <a className="about-read-more" href="/news/product-releases/">
          {locale === "zh" ? "阅读全文" : "Read more"} <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <section className="container about-structure">
        <h2>{locale === "zh" ? "我们的组织结构" : "Our structure"}</h2>
        <p>
          {locale === "zh"
            ? "OxygenAI 由非营利性的 OxygenAI Lab 和营利性的 OxygenAI 组成。OxygenAI Lab 为我们研发前沿技术；OxygenAI 运营公司以创收。OxygenAI 的使命通过这两个组织的共同作用不断推进。"
            : "OxygenAI consists of the non-profit OxygenAI Lab and the for-profit OxygenAI company. The Lab develops frontier technology; the company operates and generates revenue. Their combined work advances the mission."}
        </p>
      </section>

      <section className="container about-join">
        <div>
          <h2>{locale === "zh" ? "加入我们，共创科技未来" : "Build the future with us"}</h2>
          <a className="button primary" href="/careers/search/">{locale === "zh" ? "查看工作机会" : "View careers"}</a>
        </div>
      </section>
    </main>
  );
}
