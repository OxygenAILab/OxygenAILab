import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import NoiseCover from "./NoiseCover";

const sections = [
  ["harness", "从零重构，轻量起步"],
  ["notifications", "通知中心与额度面板"],
  ["composer", "输入框底层重设计"],
  ["scheduler", "定时任务临时下线"],
] as const;

export default function PrimaBeta8Article() {
  const { locale } = useI18n();
  return (
    <main id="main" className="mnemosyne-page prima-beta-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{locale === "zh" ? "2026年12月14日 · 产品" : "14 December 2026 · Product"}</p>
          <h1>
            {locale === "zh"
              ? "Prima BetaA / BetaB 版本更新公告"
              : "Prima BetaA / BetaB release notes"}
          </h1>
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
          <aside className="mnemosyne-toc" aria-label="文章目录">
            <p>文章目录</p>
            {sections.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>

          <div className="mnemosyne-body">
            <p>
              本次版本同时面向 BetaA、BetaB 两条测试分支推送，是一轮规模较大的底层重构版本，目标是为后续长期迭代、Thanatos 实验接入和多端统一体验打下新基础。
            </p>

            <section id="harness">
              <h2><span>01</span>从零重构，轻量起步</h2>
              <p>
                我们对前端以及配套周边后端进行完整从零重构，Harness 第二代重写工程仍在持续开发中。
              </p>
              <p>
                为了保障版本可以按时交付、顺利开启 BetaB 测试，本次版本主动裁剪了大量非基础功能，只保留 Harness 最核心、最稳定的基础能力，优先保证测试链路可用。
              </p>
              <p>
                后续我们计划保持每日提交更新的节奏，逐步把本次暂时移除的功能逐一补回、验证上线。
              </p>
              <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0021、#0008、#0011、#0018</p>
            </section>

            <section id="notifications">
              <h2><span>02</span>内置通知中心与额度查看面板</h2>
              <p>
                通知与账户额度查询能力已经内置进客户端：现在你可以直接在侧栏打开通知中心查看消息提醒；剩余额度统计入口迁移到设置页面内。
              </p>
              <p>
                过去需要跳转至 OxygenAccount WebUI 网页才能查看的内容，在客户端内就可以完成，减少跨页面切换成本。
              </p>
              <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0009</p>
            </section>

            <section id="composer">
              <h2><span>03</span>输入框底层结构重设计</h2>
              <p>
                重新梳理、改写了输入框内部结构与状态管理逻辑，调整了输入、编辑、提交、续接等交互流程，让输入行为更加直观稳定，适配持续推理、长文本输入等场景。
              </p>
              <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0015</p>
            </section>

            <section id="scheduler">
              <h2><span>04</span>定时任务临时下线</h2>
              <p>
                原有的定时任务模块存在未解决的稳定性缺陷。为避免异常调度、任务错乱等问题，本次版本先将该功能移除。
              </p>
              <p>
                问题定位、修复与回归测试完成之后，会单独上线恢复该能力。
              </p>
              <p className="mnemosyne-note"><strong>相关追踪工单：</strong>#0003</p>
            </section>

            <blockquote>
              感谢所有参与 Alpha、Beta 测试的人员，期待大家持续提供更多反馈，帮助我们打磨产品。
            </blockquote>

            <footer>
              Prima BetaA / BetaB · v26.0 Beta 8 (Build 1078) · OxygenAI
            </footer>
          </div>
        </div>
      </article>

      <section className="container mnemosyne-related">
        <header><h2>{locale === "zh" ? "继续阅读" : "Continue reading"}</h2><a href="/news/product-releases/">查看全部</a></header>
        <div>
          {[
            ["隆重介绍 Ariadne 技术", "研究 · 2026年12月14日", "/index/introducing-ariadne/", "Ariadne", "research"],
            ["隆重介绍 Mnemosyne 技术", "研究 · 2026年12月13日", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
            ["Thanatos 已投入实验", "研究 · 2026年12月13日", "/index/thanatos-prometheus/", "Thanatos", "research"],
          ].map(([title, meta, href, label, category]) => (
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
