import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["odysseus", "Odysseus"],
    ["evidence", "证据先于答案"],
    ["dataset", "数据集契约"],
    ["allocation", "学习资源分配"],
    ["validation", "逐项证伪"],
    ["status", "当前阶段"],
  ],
  en: [
    ["odysseus", "Odysseus"],
    ["evidence", "Evidence before answers"],
    ["dataset", "The dataset contract"],
    ["allocation", "Learning to allocate compute"],
    ["validation", "Falsify each module"],
    ["status", "Current stage"],
  ],
} as const;

function ChineseBody() {
  return (
    <>
      <p>
        很高兴今天与您见面。今天来，我们不讨论 TBM 的世界状态推理——那已经成为对我的刻板印象了。我们来讨论近期我们所做的工作。
      </p>
      <p>
        我们正在开始研究自己的训练路径。它与通用的路径不同，我们始终追求着“极大地提高人类生产力”的目标，所以本路径也将会具有极大的生产效率提升性。它被我们称为“奥德修斯（Odysseus）”。
      </p>

      <section id="odysseus">
        <h2><span>01</span>Odysseus</h2>
        <p>
          这一路径尚未被验证，但已提上日程。它由被训练模型本身驱动，以及外部智能体集群的标记、纠偏。听上去就是 RSI 或是蒸馏一类的，其实并不相同。
        </p>
        <p>
          我们始终认为蒸馏是极其没有学术诚信而且会带来长远弊病的行为。单纯把强模型输出直接拿来当作真值，会悄悄把对方模型的隐式偏见、幻觉模式、启发式捷径一并搬运过来。得到的模型看起来能力对齐，本质只是复刻另一个模型的行为偏好，并没有建立属于自己的证据判断能力。一旦遇到分布外问题、工具返回矛盾、环境规则发生变化，这种复制出来的能力会快速崩塌。
        </p>
      </section>

      <section id="evidence">
        <h2><span>02</span>证据先于答案</h2>
        <p>
          Odysseus 的核心出发点，是放弃寻找一个一劳永逸的“标准答案来源”。训练素材不会由单一主模型批量生成，也不会直接采信任何模型的自然语言结论。
        </p>
        <p>
          我们优先把可核验的客观证据作为根基：可执行的测试、确定的约束规范、工具运行返回的结果、环境里稳定可复现的终态。外部智能集群在这里的角色不是批改打分器，而是证据收集者、校验者与质疑者。
        </p>
        <p>
          它们的工作不是给出“对或错”，而是标出哪里证据不足、哪一段推理存在漏洞、哪一条结论缺少可验证支撑，在确定性证据缺失时才补充带置信边界的参考意见，并且保留弃权的通道。
        </p>
      </section>

      <section id="dataset">
        <h2><span>03</span>数据集契约</h2>
        <p>
          与之配套，我们同步在搭建适配这条路径的数据集。它不会是大规模无区分的网页清洗语料，也不是批量生成的问答对集合。每条样本都会附带对应的证据链路、验证方式、成本标记与任务分布信息。
        </p>
        <p>
          一条样本的价值，不只看问题与答案，更要看它能不能用来训练模型学会判断：什么时候要多做一次验证，什么时候继续采样是划算的，什么时候应当搁置判断而不是强行输出自信的结论。
        </p>
      </section>

      <section id="allocation">
        <h2><span>04</span>学习资源分配</h2>
        <p>
          常规的后训练流程往往预设固定的训练预算、固定数量的 rollout、固定的验证步骤。而在 Odysseus 的设想里，资源分配本身就是需要学习的一部分。
        </p>
        <p>
          面对简单、证据充足的任务，模型不需要消耗大量算力反复校验；面对高风险、证据模糊、环境容易漂移的任务，模型要自主权衡，决定投入多少计算去获取更多证据。
        </p>
        <p>
          我们希望最终形成的策略，追求的不是在固定评测集上刷出更高的单项分数，而是单位算力投入下，在开放、持续变化的任务分布上获得稳定的能力增益。
        </p>
      </section>

      <section id="validation">
        <h2><span>05</span>逐项证伪</h2>
        <p>
          我们也清楚这条路线存在大量待验证的假设，没有预先假定它一定成立。后续实验会设计对照基线，把证据门控、动态算力分配、长轨迹信用分配这些模块拆开检验，逐项证伪。
        </p>
        <p>只有在严格对照下收益稳定显现，我们才会认可对应设计的有效性。</p>
      </section>

      <section id="status">
        <h2><span>06</span>当前阶段</h2>
        <p>
          现阶段，Odysseus 还停留在路径论证与前期数据契约搭建阶段。我们不会急于对外放出预训练权重，也不会把多模型协作包装成现成的能力卖点。
        </p>
        <p>
          对我们而言，这件事更像一场长期试验：我们想验证，一个模型能不能不只学会输出答案，而是学会建立一套属于自己的证据观——懂得分辨证据的强弱，懂得为不确定性预留空间，懂得在有限算力下做出更理性的决策，最终服务于更可靠、更高效率的实际生产场景。
        </p>
      </section>

      <footer>Jianzhe Huang (CN), Zhou Su (AI Agent), OxygenAI Lab</footer>
    </>
  );
}

function EnglishBody() {
  return (
    <>
      <p>
        It is good to meet you today. We are not here to discuss TBM’s world-state reasoning; that has already become something of a stereotype attached to me. Today I want to discuss work we have recently begun.
      </p>
      <p>
        We are starting to develop our own training path. It differs from a general-purpose route. We continue to pursue one objective: a radical increase in human productivity. This path is therefore designed around a corresponding increase in productive efficiency. We call it Odysseus.
      </p>

      <section id="odysseus">
        <h2><span>01</span>Odysseus</h2>
        <p>
          The path is not yet validated, but it is now on our roadmap. It is driven by the model being trained, together with an external agent cluster that marks failures and corrects trajectory. At first hearing, that may sound like recursive self-improvement or distillation. It is neither.
        </p>
        <p>
          We consider distillation academically dishonest and harmful over the long term. Treating a stronger model’s output as ground truth quietly transfers its implicit biases, hallucination patterns, and heuristic shortcuts into the student. The resulting model may look capability-aligned, but it has only copied another model’s behavioral preferences. It has not built its own capacity to judge evidence. When it encounters out-of-distribution problems, contradictory tool results, or a changed environment, that copied capability can collapse quickly.
        </p>
      </section>

      <section id="evidence">
        <h2><span>02</span>Evidence before answers</h2>
        <p>
          Odysseus starts by abandoning the search for a single, permanent source of “correct answers.” Training material will not be generated in bulk by one master model, and no model’s natural-language conclusion will be accepted directly.
        </p>
        <p>
          We privilege objective, checkable evidence: executable tests, fixed constraints, tool outputs, and stable reproducible end states. The external agent cluster is not a grading oracle. It is a group of evidence collectors, verifiers, and challengers.
        </p>
        <p>
          Their job is not to declare “right” or “wrong.” They identify missing evidence, flawed reasoning steps, and conclusions without verifiable support. When deterministic evidence is absent, they may add bounded-confidence commentary, and they always retain the option to abstain.
        </p>
      </section>

      <section id="dataset">
        <h2><span>03</span>The dataset contract</h2>
        <p>
          In parallel, we are building a dataset for this path. It will not be a large undifferentiated web crawl, nor a collection of mass-generated question-answer pairs. Every sample carries its evidence chain, verification method, cost markers, and task-distribution metadata.
        </p>
        <p>
          A sample is valuable not only because of its question and answer, but because it can teach a model when to run another verification, when further sampling is worth the cost, and when it should withhold judgment rather than force a confident conclusion.
        </p>
      </section>

      <section id="allocation">
        <h2><span>04</span>Learning to allocate compute</h2>
        <p>
          Conventional post-training often assumes a fixed training budget, a fixed number of rollouts, and fixed verification steps. Odysseus treats resource allocation itself as something to learn.
        </p>
        <p>
          For simple tasks with sufficient evidence, the model should not spend heavily on repeated validation. For high-risk tasks with ambiguous evidence and unstable environments, it should weigh the value of spending more compute to acquire additional evidence.
        </p>
        <p>
          The resulting policy should not chase a higher single score on a fixed benchmark. It should seek stable capability gains per unit of compute across an open, continuously changing task distribution.
        </p>
      </section>

      <section id="validation">
        <h2><span>05</span>Falsify each module</h2>
        <p>
          We also recognize that this route contains many untested hypotheses. We do not assume that it will work. The experiments will use controlled baselines and separate evidence gating, dynamic compute allocation, and long-trajectory credit assignment so each mechanism can be tested and falsified independently.
        </p>
        <p>A design will count only when its benefit appears consistently under strict controls.</p>
      </section>

      <section id="status">
        <h2><span>06</span>Current stage</h2>
        <p>
          Odysseus remains at the stage of path validation and early dataset-contract construction. We will not rush to publish pretrained weights, and we will not package multi-agent collaboration as an off-the-shelf capability claim.
        </p>
        <p>
          For us, this is a long-running experiment: can a model learn something beyond producing answers? Can it build its own evidentiary discipline, distinguish strong from weak evidence, reserve space for uncertainty, and make more rational decisions under limited compute in service of more reliable and productive work?
        </p>
      </section>

      <footer>Jianzhe Huang (CN), Zhou Su (AI Agent), OxygenAI Lab</footer>
    </>
  );
}

export default function OdysseusTrainingPathArticle() {
  const { locale } = useI18n();
  const english = locale === "en";
  const related = english
    ? [
        ["Introducing Ariadne", "Research · 14 Dec 2026", "/index/introducing-ariadne/", "Ariadne"],
        ["Introducing Mnemosyne", "Research · 13 Dec 2026", "/index/introducing-mnemosyne/", "Mnemosyne"],
        ["Thanatos enters experimentation", "Research · 13 Dec 2026", "/index/thanatos-prometheus/", "Thanatos"],
      ]
    : [
        ["隆重介绍 Ariadne 技术", "研究 · 2026年12月14日", "/index/introducing-ariadne/", "Ariadne"],
        ["隆重介绍 Mnemosyne 技术", "研究 · 2026年12月13日", "/index/introducing-mnemosyne/", "Mnemosyne"],
        ["Thanatos 已投入实验", "研究 · 2026年12月13日", "/index/thanatos-prometheus/", "Thanatos"],
      ];

  return (
    <main id="main" className="mnemosyne-page odysseus-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{english ? "12 December 2026 · Research" : "2026年12月12日 · 研究"}</p>
          <h1>{english ? "Building our own training datasets and training path" : "我们正在建立自己的训练数据集和训练路径"}</h1>
          <p>Jianzhe Huang (CN), Zhou Su (AI Agent), OxygenAI Lab</p>
          <NoiseCover
            className="mnemosyne-hero-cover"
            title="Odysseus"
            label="Odysseus"
            category="research"
            variant={6}
          />
        </header>

        <div className="container mnemosyne-layout">
          <aside className="mnemosyne-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {sections[locale].map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>
          <div className="mnemosyne-body">{english ? <EnglishBody /> : <ChineseBody />}</div>
        </div>
      </article>

      <section className="container mnemosyne-related">
        <header>
          <h2>{english ? "Continue reading" : "继续阅读"}</h2>
          <a href="/research/index/">{english ? "View all" : "查看全部"}</a>
        </header>
        <div>
          {related.map(([title, meta, href, label]) => (
            <a href={href} key={title}>
              <NoiseCover title={title} label={label} category="research" />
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
