import { ArrowRight, ArrowUpRight } from "lucide-react";
import { careerRoles } from "../data/careers";
import { useI18n } from "../i18n";
import type { Localized } from "../data/content";
import NoiseCover from "./NoiseCover";

type Feature = { title: Localized; type: Localized; date: string; copy: Localized; href: string };

const clioStories: Feature[] = [
  {
    title: { zh: "隆重介绍 Mnemosyne 技术", en: "Introducing Mnemosyne" },
    type: { zh: "出版", en: "Publication" },
    date: "2026年12月13日",
    copy: { zh: "从 500 题实验重新理解记忆的检索单位、作答协议与存储边界。", en: "Revisiting retrieval units, answer protocols, and storage boundaries through 500-question experiments." },
    href: "/index/introducing-mnemosyne/",
  },
  {
    title: { zh: "Thanatos 开始投入实验", en: "Thanatos enters experimentation" },
    type: { zh: "结论", en: "Conclusion" },
    date: "2026年12月03日",
    copy: { zh: "从架构讨论进入实验阶段，验证长任务可靠性、边界和失败恢复。", en: "Moving from architecture into experiments on long-task reliability, boundaries, and recovery." },
    href: "/index/thanatos-prometheus/",
  },
];

function IndexAction({ locale, full = false }: { locale: "zh" | "en"; full?: boolean }) {
  return (
    <a className={`research-overview-cta${full ? " full" : ""}`} href="/research/index/">
      <span>{locale === "zh" ? "前往研究索引" : "Open research index"}</span>
      <strong>{locale === "zh" ? "查看更多" : "View more"}</strong>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function Research() {
  const { locale } = useI18n();
  const featuredRoles = careerRoles.filter((role) => ["lab-model-lead", "lab-training-inference"].includes(role.id));

  return (
    <main id="main" className="research-overview-page">
      <section className="container research-overview-hero">
        <p className="research-kicker">{locale === "zh" ? "研究" : "Research"}</p>
        <h1>{locale === "zh" ? "以开放创造人类更明媚的未来，氧合万物。" : "An open future, built from primitives."}</h1>
        <p>
          {locale === "zh"
            ? "我们相信，我们的研究将会极大地提高生产力。更高效、更具创造性。构建开放和强大的 AGI 是我们的使命。"
            : "We believe our research will greatly expand productivity, efficiency, and creativity. Building open and capable AGI is our mission."}
        </p>
        <a className="button ghost research-policy-link" href="/privacy/">
          {locale === "zh" ? "了解政策" : "Read policies"} <ArrowRight aria-hidden="true" />
        </a>
      </section>

      <section className="container research-overview-section">
        <header>
          <h2>Clio</h2>
          <p>
            {locale === "zh"
              ? "OxygenAI 的 Clio 系列模型是快速、多用途、高性价比的大语言模型与未来人工智能方向载体系统，旨在理解背景信息、生成内容，并对文本、图片等进行推理。"
              : "OxygenAI's Clio family is a fast, versatile, and cost-efficient system of language models and future AI primitives for understanding context, generating content, and reasoning across text and images."}
          </p>
        </header>
        <div className="research-overview-grid">
          {clioStories.map((story) => (
            <a className="research-feature-card" href={story.href} key={story.title.en}>
              <NoiseCover
                className="research-media-placeholder"
                title={story.title.en}
                label={story.title.en.includes("Mnemosyne") ? "Mnemosyne" : "Thanatos"}
                category="research"
              />
              <h3>{story.title[locale]}</h3>
              <p className="research-feature-meta">{story.type[locale]} <time>{story.date}</time></p>
              <p>{story.copy[locale]}</p>
            </a>
          ))}
          <IndexAction locale={locale} full={clioStories.length === 0} />
        </div>
      </section>

      <section className="container research-overview-section">
        <header>
          <h2>{locale === "zh" ? "视觉" : "Vision"}</h2>
          <p>
            {locale === "zh"
              ? "我们在视觉与多模态上的研究，不止于热门扩散模型方向。更包含实时动态场景生成决策模型等独家研究方向。"
              : "Our visual and multimodal research goes beyond popular diffusion models to include real-time dynamic scene-generation and decision models."}
          </p>
        </header>
        <div className="research-overview-grid research-overview-grid--empty">
          <IndexAction locale={locale} full />
        </div>
      </section>

      <section className="container research-overview-section research-jobs">
        <header>
          <h2>{locale === "zh" ? "特色职位" : "Featured roles"}</h2>
          <p>
            {locale === "zh"
              ? "我们求贤若渴，欢迎优秀人才加入我们的团队。请查看我们的特色职位或所有空缺职位。"
              : "We are looking for exceptional people. Explore featured roles or all open positions."}
          </p>
          <a className="button ghost" href="/careers/search/">
            {locale === "zh" ? "查看全部工作机会" : "View all open roles"} <ArrowUpRight aria-hidden="true" />
          </a>
        </header>
        <div className="research-job-list">
          {featuredRoles.map((role) => (
            <a key={role.id} href={`/careers/${role.id}/`}>
              <div>
                <h3>{role.title[locale]}</h3>
                <p>{role.team[locale]} · {role.location[locale]}</p>
              </div>
              <span>{locale === "zh" ? "查看职位" : "View role"} <ArrowUpRight aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="container research-all-cta">
        <div>
          <h2>{locale === "zh" ? "探索所有研究" : "Explore all research"}</h2>
          <a className="button primary" href="/research/index/">{locale === "zh" ? "查看研究索引" : "Open research index"}</a>
        </div>
      </section>
    </main>
  );
}
