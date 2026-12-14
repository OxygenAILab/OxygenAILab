import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["positioning", "Thanatos 的定位"],
    ["progression", "递进式实验方案"],
    ["prometheus", "Prometheus 阶段"],
    ["monitoring", "监控与风险控制"],
    ["progress", "持续公开进展"],
  ],
  en: [
    ["positioning", "What Thanatos is"],
    ["progression", "A progressive experiment"],
    ["prometheus", "The Prometheus phase"],
    ["monitoring", "Monitoring and risk control"],
    ["progress", "Open progress"],
  ],
} as const;

function ChineseBody() {
  return (
    <>
      <header>
        <p className="tanatos-meta">2026年12月13日 · 研究</p>
        <h1>Thanatos 已投入实验</h1>
        <p className="tanatos-author">Jianzhe Huang (CN), OxygenAI Lab</p>
      </header>
      <p>今天，我们正式开启「塔纳托斯（Thanatos）」实验的首个阶段，阶段代号：「普罗米修斯（Prometheus）」。</p>
      <section id="positioning">
        <h2>Thanatos 的定位</h2>
        <p>在深入实验内容之前，我们先明确 Thanatos 的定位。Thanatos 是我们的验证实验模型：采用权重迁移替代传统从头预训练的路线，通过对基座模型做多轮可解释性分析、模块消融与定向后训练，集中验证我们一系列前沿技术构想。它承载三项核心技术的验证任务：「奥德修斯（Odysseus）」学习路径、「墨勒忒（Melete）」推理优化，以及「佩托（Peito）」自我迭代机制。</p>
      </section>
      <section id="progression">
        <h2>递进式实验方案</h2>
        <p>整个实验将遵循递进式方案推进。我们会逐步提升基座参数规模，持续观测三项技术在不同参数量基座上的表现。通过这一组对照观测，我们希望提炼出稳定、可复现的规律，同时建立风险感知能力，在模型出现异常表现时及时介入、调整实验策略。</p>
      </section>
      <section id="prometheus">
        <h2>Prometheus 阶段</h2>
        <p>Prometheus 阶段的首要目标不是交付面向终端的成品模型，而是建立干净、可控的实验基线。我们将固定权重迁移流程作为基准，系统性采集推理质量、任务收敛速度、自迭代稳定性等关键指标，区分基座原生能力与三项自研机制带来的增量收益。配套设置多组消融对照：关闭 Melete 推理优化、切断 Peito 自我迭代循环、移除 Odysseus 学习调度逻辑，与完整配置版本进行横向对比。</p>
      </section>
      <section id="monitoring">
        <h2>监控与风险控制</h2>
        <p>所有实验指标将接入统一监控面板，重点捕捉参数扩容过程中的关键拐点，包括推理能力退化、自迭代过程发散、权重迁移适配失效等潜在风险。当观测到偏离预期的现象时，对应实验分支将暂停，保存模型检查点，回溯消融链路定位根源，修正实验假设后再继续后续档位的测试。</p>
      </section>
      <section id="progress">
        <h2>持续公开进展</h2>
        <p>在完成 Prometheus 阶段的基线采集与假设验证之后，我们再评估是否进入下一阶段，开展 Thanatos 的多模块耦合调优与长上下文闭环能力测试。</p>
        <p>我们会持续对外同步实验进展，公开可分享的观测结论与阶段性发现。</p>
      </section>
    </>
  );
}

function EnglishBody() {
  return (
    <>
      <header>
        <p className="tanatos-meta">13 December 2026 · Research</p>
        <h1>Thanatos enters experimentation</h1>
        <p className="tanatos-author">Jianzhe Huang (CN), OxygenAI Lab</p>
      </header>
      <p>Today we begin the first phase of the Thanatos experiment. Its codename is Prometheus.</p>
      <section id="positioning">
        <h2>What Thanatos is</h2>
        <p>Before describing the experiments, it helps to define what Thanatos is. Thanatos is our validation model: instead of starting from scratch with conventional pretraining, it uses weight transfer, repeated interpretability analysis, module ablation, and targeted post-training on a base model. It exists to validate several frontier technical hypotheses at once. Three mechanisms are under test: the Odysseus learning path, the Melete reasoning optimizer, and the Peito self-iteration mechanism.</p>
      </section>
      <section id="progression">
        <h2>A progressive experiment</h2>
        <p>The experiment proceeds in stages. We will increase base-model scale step by step and observe how the three mechanisms behave at each parameter tier. This controlled sequence is intended to surface stable, reproducible patterns while also giving us enough risk awareness to intervene when a model starts behaving abnormally.</p>
      </section>
      <section id="prometheus">
        <h2>The Prometheus phase</h2>
        <p>Prometheus is not intended to ship a finished end-user model. Its first job is to establish a clean, controllable experimental baseline. We hold the weight-transfer pipeline fixed, then measure reasoning quality, convergence speed, and self-iteration stability. The goal is to separate capabilities native to the base model from gains produced by the three new mechanisms. We also run matched ablations: Melete disabled, the Peito feedback loop severed, and Odysseus scheduling removed, each compared with the fully configured system.</p>
      </section>
      <section id="monitoring">
        <h2>Monitoring and risk control</h2>
        <p>All experiment metrics feed one monitoring surface. We watch for turning points during scale-up, including reasoning degradation, divergence in the self-iteration loop, and failures in weight-transfer adaptation. When a branch departs from expectation, we pause it, save the model checkpoint, trace the ablation chain back to the cause, revise the hypothesis, and only then continue testing the next tier.</p>
      </section>
      <section id="progress">
        <h2>Open progress</h2>
        <p>After Prometheus baseline collection and hypothesis validation, we will decide whether to move to the next stage: multi-module coupling and long-context closed-loop evaluation for Thanatos.</p>
        <p>We will continue to publish experiment progress, shareable observations, and phase-level findings.</p>
      </section>
    </>
  );
}

export default function ThanatosArticle() {
  const { locale } = useI18n();
  const english = locale === "en";
  const related = english
    ? [
        ["Introducing Ariadne", "Research · 14 Dec 2026", "/index/introducing-ariadne/", "Ariadne", "research"],
        ["Prima Beta 8 release notes", "Product · 14 Dec 2026", "/news/prima-beta-8/", "Beta 8", "product"],
        ["Introducing Mnemosyne", "Research · 13 Dec 2026", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
      ]
    : [
        ["隆重介绍 Ariadne 技术", "研究 · 2026年12月14日", "/index/introducing-ariadne/", "Ariadne", "research"],
        ["Prima Beta 8 版本更新公告", "产品 · 2026年12月14日", "/news/prima-beta-8/", "Beta 8", "product"],
        ["隆重介绍 Mnemosyne 技术", "研究 · 2026年12月13日", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
      ];

  return (
    <main id="main" className="tanatos-page tanatos-article-page">
      <article className="tanatos-article" id="article">
        <div className="container tanatos-article-layout">
          <aside className="tanatos-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {sections[locale].map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>
          <div className="tanatos-body">
            {english ? <EnglishBody /> : <ChineseBody />}
          </div>
        </div>
      </article>
      <section className="container tanatos-related">
        <header>
          <h2>{english ? "Continue reading" : "继续阅读"}</h2>
          <a href="/research/index/">{english ? "View all" : "查看全部"}</a>
        </header>
        <div>
          {related.map(([title, meta, href, coverLabel, category]) => (
            <a href={href} key={title}>
              <NoiseCover className="tanatos-related-media" title={title} label={coverLabel} category={category as "research" | "product"} />
              <h3>{title}</h3>
              <p>{meta}</p>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
