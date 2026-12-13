import { ArrowRight, ArrowUpRight } from "lucide-react";
import { careerCategoryLabels } from "../data/careers";
import { useI18n } from "../i18n";

const values = [
  {
    zh: ["找到方法", "问题不会自动变简单。我们期待你主动拆解约束，把模糊目标变成可以推进的下一步。"],
    en: ["Find a way", "Problems do not become simple on their own. We expect you to decompose constraints and turn ambiguous goals into the next concrete step."],
  },
  {
    zh: ["创造优于控制", "新系统需要新的工作方式。先提出可验证的方案，再用证据修正它。"],
    en: ["Creation over control", "New systems require new ways of working. Propose a testable approach, then revise it with evidence."],
  },
  {
    zh: ["快速更新", "信息变化时，及时放弃失效假设。速度来自更短的反馈循环，而不是更响的结论。"],
    en: ["Update quickly", "Abandon failed assumptions when information changes. Speed comes from shorter feedback loops, not louder conclusions."],
  },
  {
    zh: ["保持专注", "重要工作通常需要长时间连续投入。我们尊重深度工作，也要求把结果写清楚。"],
    en: ["Sustained focus", "Important work requires long stretches of attention. We respect deep work and expect results to be made legible."],
  },
] as const;

export default function Careers() {
  const { locale } = useI18n();

  return (
    <main id="main" className="careers-hub-page">
      <section className="container careers-hub-hero">
        <p>{locale === "zh" ? "公司" : "Company"}</p>
        <h1>
          {locale === "zh"
            ? <>开发安全、有益的<br />AI 系统。</>
            : <>Develop safe,<br />beneficial AI systems.</>}
        </h1>
        <div>
          <p>
            {locale === "zh"
              ? "我们寻找好奇心强、愿意面对模糊问题，并把长期任务做到底的人。"
              : "We look for curious people who can stay with ambiguous problems and carry long tasks through to the end."}
          </p>
          <a className="button primary" href="/careers/search/">
            {locale === "zh" ? "查看开放职位" : "Explore open roles"} <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="container careers-hub-intro">
        <h2>{locale === "zh" ? "把复杂留给系统，把秩序交给用户。" : "Take complexity out of the system and return order to the user."}</h2>
        <div>
          <p>
            {locale === "zh"
              ? "OxygenAI 的工作围绕 Prima、OxygenAI Lab 与底层 Agent 基础设施展开。你会和产品、研究、设计与工程团队一起工作，直接面对真实任务中的失败、边界和返工。"
              : "Work at OxygenAI centers on Prima, OxygenAI Lab, and the agent infrastructure underneath. You will work across product, research, design, and engineering against real failures, boundaries, and rework."}
          </p>
          <p>
            {locale === "zh"
              ? "我们不要求每个人都来自同一种背景。我们更关心你如何判断问题、如何协作，以及能否把做过的事情解释清楚。"
              : "We do not expect every person to come from the same background. We care more about how you judge problems, collaborate, and explain the work you have done."}
          </p>
        </div>
      </section>

      <section className="container careers-values">
        <header>
          <p>{locale === "zh" ? "工作方式" : "How we work"}</p>
          <h2>{locale === "zh" ? "几条我们真正会用来做决定的准则。" : "A few principles we actually use to make decisions."}</h2>
        </header>
        <div>
          {values.map((item, index) => (
            <article key={item.en[0]}>
              <span>0{index + 1}</span>
              <h3>{item[locale][0]}</h3>
              <p>{item[locale][1]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container careers-team-links">
        <header>
          <p>{locale === "zh" ? "团队" : "Teams"}</p>
          <h2>{locale === "zh" ? "从你擅长的方向开始。" : "Start with the work you know how to move."}</h2>
        </header>
        <div>
          {(["product", "engineering", "business", "lab"] as const).map((category) => (
            <a key={category} href={`/careers/search/?team=${category}`}>
              <span>{careerCategoryLabels[category][locale]}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="container careers-hub-cta">
        <div>
          <p>{locale === "zh" ? "开放职位" : "Open roles"}</p>
          <h2>{locale === "zh" ? "看看哪一项工作应该由你来做。" : "Find the work that should be yours."}</h2>
        </div>
        <a className="button primary" href="/careers/search/">
          {locale === "zh" ? "搜索全部职位" : "Search all roles"} <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
