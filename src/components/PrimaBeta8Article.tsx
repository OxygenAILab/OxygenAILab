import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["harness", "从零重构，轻量起步"],
    ["notifications", "通知中心与额度面板"],
    ["composer", "输入框底层重设计"],
    ["scheduler", "定时任务临时下线"],
    ["visual", "多端视觉统一"],
    ["context", "模型服务链路优化"],
    ["mnemosyne", "StreamingMemo 升级 Mnemosyne"],
    ["thanatos", "Thanatos Preview Alpha 6"],
  ],
  en: [
    ["harness", "A lighter Harness rewrite"],
    ["notifications", "Notifications and usage"],
    ["composer", "Composer redesign"],
    ["scheduler", "Scheduled tasks paused"],
    ["visual", "One visual system across platforms"],
    ["context", "A lighter long-context path"],
    ["mnemosyne", "StreamingMemo becomes Mnemosyne"],
    ["thanatos", "Thanatos Preview Alpha 6"],
  ],
} as const;

function ChineseBody() {
  return (
    <>
      <p>
        本次版本同时面向 BetaA、BetaB 两条测试分支推送，是一轮规模较大的底层重构版本，目标是为后续长期迭代、Thanatos 实验接入和多端统一体验打下新基础。
      </p>

      <section id="harness">
        <h2><span>01</span>从零重构，轻量起步</h2>
        <p>我们对前端以及配套周边后端进行完整从零重构，Harness 第二代重写工程仍在持续开发中。</p>
        <p>为了保障版本可以按时交付、顺利开启 BetaB 测试，本次版本主动裁剪了大量非基础功能，只保留 Harness 最核心、最稳定的基础能力，优先保证测试链路可用。</p>
        <p>后续我们计划保持每日提交更新的节奏，逐步把本次暂时移除的功能逐一补回、验证上线。</p>
        <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0021、#0008、#0011、#0018</p>
      </section>

      <section id="notifications">
        <h2><span>02</span>内置通知中心与额度查看面板</h2>
        <p>通知与账户额度查询能力已经内置进客户端：现在你可以直接在侧栏打开通知中心查看消息提醒；剩余额度统计入口迁移到设置页面内。</p>
        <p>过去需要跳转至 OxygenAccount WebUI 网页才能查看的内容，在客户端内就可以完成，减少跨页面切换成本。</p>
        <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0009</p>
      </section>

      <section id="composer">
        <h2><span>03</span>输入框底层结构重设计</h2>
        <p>重新梳理、改写了输入框内部结构与状态管理逻辑，调整了输入、编辑、提交、续接等交互流程，让输入行为更加直观稳定，适配持续推理、长文本输入等场景。</p>
        <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0015</p>
      </section>

      <section id="scheduler">
        <h2><span>04</span>定时任务临时下线</h2>
        <p>原有的定时任务模块存在未解决的稳定性缺陷。为避免异常调度、任务错乱等问题，本次版本先将该功能移除。</p>
        <p>问题定位、修复与回归测试完成之后，会单独上线恢复该能力。</p>
        <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0003</p>
      </section>

      <section id="visual">
        <h2><span>05</span>多端视觉统一：移动端设计规范落地 PC 端</h2>
        <p>将手机版已经验证成熟的设计语言、布局范式、组件风格同步到桌面客户端，统一两条端的视觉体系，界面观感更加现代、风格保持一致。</p>
      </section>

      <section id="context">
        <h2><span>06</span>模型服务链路同步优化，长上下文更轻快</h2>
        <p>同步跟进 Nothing Platform 上游更新，优化上下文传递链路。在不需要触发上下文压缩的场景下，长对话、长上下文的传输与处理开销降低，响应更流畅。</p>
      </section>

      <section id="mnemosyne">
        <h2><span>07</span>StreamingMemo 正式下线，全面升级为 Mnemosyne</h2>
        <p>原 StreamingMemo 记忆模块停止对外服务，完成技术升级迭代，全新的 Mnemosyne 记忆体系正式接替它。</p>
        <p>详细设计、原理与使用说明，请查阅博客：<a href="/index/introducing-mnemosyne/">隆重介绍 Mnemosyne 技术</a>。</p>
      </section>

      <section id="thanatos">
        <h2><span>08</span>Thanatos Preview Alpha 6 灰度开放测试</h2>
        <p>Thanatos 实验模型的 Preview Alpha 6 版本开启灰度放量，面向指定测试用户开放体验。</p>
        <p>关于 Clio 与 Thanatos 实验方案、评估目标与边界，详见博客：<a href="/index/introducing-clio-tanatos/">Clio · Thanatos 技术介绍</a>。</p>
      </section>

      <blockquote>感谢所有参与 Alpha、Beta 测试的人员，期待大家持续提供更多反馈，帮助我们打磨产品。</blockquote>
      <footer>Prima BetaA / BetaB · v26.0 Beta 8 (Build 1078) · OxygenAI</footer>
    </>
  );
}

function EnglishBody() {
  return (
    <>
      <p>
        This release ships to both BetaA and BetaB. It is a broad foundation rewrite intended to prepare the product for sustained iteration, the Thanatos experiments, and a consistent experience across platforms.
      </p>

      <section id="harness">
        <h2><span>01</span>A lighter Harness rewrite</h2>
        <p>We rebuilt the frontend and its supporting backend from the ground up. The second-generation Harness rewrite remains under active development.</p>
        <p>To keep the release on schedule and open BetaB testing on time, we deliberately removed a large set of non-foundational features. This build keeps only the core Harness capabilities needed for a stable test path.</p>
        <p>We plan to return to a daily shipping cadence and restore the removed capabilities one by one as each one is verified.</p>
        <p className="mnemosyne-note"><strong>Tracking issues:</strong> #0021, #0008, #0011, #0018</p>
      </section>

      <section id="notifications">
        <h2><span>02</span>Notifications and usage are now built in</h2>
        <p>Notifications and account usage are now available inside the client. Open the notification center from the sidebar to review alerts; remaining usage now lives in Settings.</p>
        <p>Information that previously required a trip to the OxygenAccount WebUI can now be checked without leaving the app.</p>
        <p className="mnemosyne-note"><strong>Tracking issue:</strong> #0009</p>
      </section>

      <section id="composer">
        <h2><span>03</span>Composer redesigned from the state layer up</h2>
        <p>We reworked the composer’s internal structure and state management, including input, editing, submission, and continuation. The result is a clearer and more stable interaction for sustained reasoning and long-form input.</p>
        <p className="mnemosyne-note"><strong>Tracking issue:</strong> #0015</p>
      </section>

      <section id="scheduler">
        <h2><span>04</span>Scheduled tasks temporarily paused</h2>
        <p>The scheduled-task module still has unresolved stability defects. It has been removed from this build to prevent incorrect scheduling and task-state corruption.</p>
        <p>We will restore it in a separate release after diagnosis, repair, and regression testing are complete.</p>
        <p className="mnemosyne-note"><strong>Tracking issue:</strong> #0003</p>
      </section>

      <section id="visual">
        <h2><span>05</span>One visual system across platforms</h2>
        <p>The design language, layout patterns, and component styling proven on mobile are now reflected in the desktop client. Both platforms share one visual system, with a more modern and consistent interface.</p>
      </section>

      <section id="context">
        <h2><span>06</span>A lighter long-context path</h2>
        <p>We followed the latest Nothing Platform upstream changes and optimized context transport. When compression is not required, long conversations and large contexts now carry less transfer and processing overhead, producing a smoother response.</p>
      </section>

      <section id="mnemosyne">
        <h2><span>07</span>StreamingMemo is now Mnemosyne</h2>
        <p>The original StreamingMemo memory module has been retired. Its replacement is the new Mnemosyne memory system, which is now live.</p>
        <p>Read the design, principles, and usage notes in <a href="/index/introducing-mnemosyne/">Introducing Mnemosyne</a>.</p>
      </section>

      <section id="thanatos">
        <h2><span>08</span>Thanatos Preview Alpha 6 enters gradual rollout</h2>
        <p>Preview Alpha 6 of the Thanatos experimental model is now rolling out gradually to selected testers.</p>
        <p>Read <a href="/index/introducing-clio-tanatos/">the Clio · Thanatos introduction</a> for the experiment design, evaluation goals, and scope.</p>
      </section>

      <blockquote>Thank you to everyone who has taken part in the Alpha and Beta tests. Your continued feedback is what helps us make the product better.</blockquote>
      <footer>Prima BetaA / BetaB · v26.0 Beta 8 (Build 1078) · OxygenAI</footer>
    </>
  );
}

export default function PrimaBeta8Article() {
  const { locale } = useI18n();
  const english = locale === "en";
  const related = english
    ? [
        ["Introducing Ariadne", "Research · 14 Dec 2026", "/index/introducing-ariadne/", "Ariadne", "research"],
        ["Introducing Mnemosyne", "Research · 13 Dec 2026", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
        ["Thanatos enters experimentation", "Research · 13 Dec 2026", "/index/thanatos-prometheus/", "Thanatos", "research"],
      ]
    : [
        ["隆重介绍 Ariadne 技术", "研究 · 2026年12月14日", "/index/introducing-ariadne/", "Ariadne", "research"],
        ["隆重介绍 Mnemosyne 技术", "研究 · 2026年12月13日", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
        ["Thanatos 已投入实验", "研究 · 2026年12月13日", "/index/thanatos-prometheus/", "Thanatos", "research"],
      ];

  return (
    <main id="main" className="mnemosyne-page prima-beta-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{english ? "14 December 2026 · Product" : "2026年12月14日 · 产品"}</p>
          <h1>{english ? "Prima BetaA / BetaB release notes" : "Prima BetaA / BetaB 版本更新公告"}</h1>
          <p>v26.0 Beta 8 (Build 1078)</p>
          <NoiseCover
            className="mnemosyne-hero-cover"
            title="Prima Beta 8"
            label="Prima Beta 8"
            category="product"
            variant={4}
          />
        </header>

        <div className="container mnemosyne-layout">
          <aside className="mnemosyne-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {sections[locale].map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>

          <div className="mnemosyne-body">
            {english ? <EnglishBody /> : <ChineseBody />}
          </div>
        </div>
      </article>

      <section className="container mnemosyne-related">
        <header>
          <h2>{english ? "Continue reading" : "继续阅读"}</h2>
          <a href="/news/product-releases/">{english ? "View all" : "查看全部"}</a>
        </header>
        <div>
          {related.map(([title, meta, href, label, category]) => (
            <a href={href} key={title}>
              <NoiseCover title={title} label={label} category={category as "research" | "product"} />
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
