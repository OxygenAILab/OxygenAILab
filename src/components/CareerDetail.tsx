import { ArrowLeft, ArrowRight } from "lucide-react";
import { applicationItems, careerRoles, type CareerCategory } from "../data/careers";
import { useI18n } from "../i18n";

const collaboration: Record<CareerCategory, { zh: string; en: string }> = {
  product: {
    zh: "与工程、设计、研究和商务团队一起，把真实场景转化为清晰的产品约束。",
    en: "Work with engineering, design, research, and business teams to turn real scenarios into clear product constraints.",
  },
  engineering: {
    zh: "与产品和研究团队一起，把原型、接口和运行约束收敛为可以稳定维护的系统。",
    en: "Work with product and research teams to turn prototypes, interfaces, and operational constraints into maintainable systems.",
  },
  business: {
    zh: "与产品、客户和交付团队一起，把一线反馈转化为可以排序的需求和行动。",
    en: "Work with product, customers, and delivery teams to turn field feedback into prioritized requirements and action.",
  },
  lab: {
    zh: "与训练、评测、产品和基础设施团队一起，把研究假设变成可复现的实验结论。",
    en: "Work with training, evaluation, product, and infrastructure teams to turn research hypotheses into reproducible conclusions.",
  },
};

const requirements: Record<CareerCategory, Array<{ zh: string; en: string }>> = {
  product: [
    { zh: "有复杂软件产品从定义到交付的完整经验，能判断哪些问题值得先做。", en: "Experience taking complex software from definition to delivery, with judgment about what should come first." },
    { zh: "能与工程和研究团队使用同一种精确语言讨论边界、失败与取舍。", en: "Can discuss boundaries, failure, and tradeoffs precisely with engineering and research." },
    { zh: "愿意持续观察真实使用，而不是只依赖内部假设。", en: "Willing to observe real use continuously instead of relying only on internal assumptions." },
    { zh: "能把判断写成清楚的文档、范围和验收标准。", en: "Can express judgment through clear documents, scope, and acceptance criteria." },
  ],
  engineering: [
    { zh: "具备生产级系统开发经验，能处理状态、并发、一致性和可观测性。", en: "Production software experience with state, concurrency, consistency, and observability." },
    { zh: "能在不完整需求下建立可验证的技术方案，并主动缩小故障范围。", en: "Can form testable technical plans under incomplete requirements and actively narrow failure scope." },
    { zh: "重视接口、数据和代码的可维护性，而不只追求一次性的原型速度。", en: "Values maintainable interfaces, data, and code rather than prototype speed alone." },
    { zh: "愿意写测试、复盘故障，并把修复同步到相邻系统。", en: "Willing to write tests, review failures, and carry fixes into adjacent systems." },
  ],
  business: [
    { zh: "有面向企业或开发者客户的沟通、方案和推进经验。", en: "Experience communicating with and advancing proposals for enterprise or developer customers." },
    { zh: "能区分客户表面要求、真实约束和可以产品化的共性需求。", en: "Can separate surface requests, real constraints, and common needs that can become product." },
    { zh: "能把承诺、边界和后续动作记录清楚，保持长期信任。", en: "Can record commitments, boundaries, and next actions clearly to preserve long-term trust." },
    { zh: "愿意面对长销售周期、上线阻力和重复反馈，不回避收尾工作。", en: "Willing to work through long sales cycles, launch friction, and repeated feedback without avoiding closure." },
  ],
  lab: [
    { zh: "具备模型训练、推理、评测或对齐中至少一个方向的扎实经验。", en: "Strong experience in at least one of model training, inference, evaluation, or alignment." },
    { zh: "能设计对照实验，区分基座能力、实现偏差与真实方法收益。", en: "Can design controlled experiments that separate base capability, implementation error, and genuine method gains." },
    { zh: "重视数据来源、可复现性和风险观测，不用单次结果替代结论。", en: "Values data provenance, reproducibility, and risk observation rather than drawing conclusions from a single run." },
    { zh: "愿意与产品团队共享阶段性发现，也愿意明确说哪些结论还不成立。", en: "Willing to share interim findings with product teams and state clearly which conclusions do not yet hold." },
  ],
};

export default function CareerDetail() {
  const { locale } = useI18n();
  const roleId = document.body.dataset.role;
  const role = careerRoles.find((item) => item.id === roleId);

  if (!role) {
    return (
      <main id="main" className="container career-detail-page">
        <p>{locale === "zh" ? "没有找到这个职位。" : "This role could not be found."}</p>
        <a className="button ghost" href="/careers/search/">{locale === "zh" ? "返回职位搜索" : "Back to role search"}</a>
      </main>
    );
  }

  const responsibilities = [
    role.description[locale],
    locale === "zh"
      ? `围绕“${role.focus.zh}”定义优先级、边界和验收标准。`
      : `Define priorities, boundaries, and acceptance criteria around ${role.focus.en}.`,
    collaboration[role.category][locale],
    locale === "zh"
      ? "把阶段性结果写成文档或可运行能力，主动暴露风险、缺口和下一轮假设。"
      : "Turn interim results into documents or working capability while making risks, gaps, and next assumptions visible.",
  ];

  return (
    <main id="main" className="career-detail-page">
      <article>
        <header className="career-detail-hero">
          <div className="container">
            <p>Careers</p>
            <h1>{role.title[locale]}</h1>
            <div>
              <span>{role.team[locale]}</span>
              <span>{role.location[locale]}</span>
              <span>{role.count > 1 ? `${role.count} ${locale === "zh" ? "个名额" : "openings"}` : locale === "zh" ? "1 个名额" : "1 opening"}</span>
            </div>
          </div>
        </header>

        <div className="container career-detail-layout">
          <aside>
            <a href="/careers/search/"><ArrowLeft aria-hidden="true" />{locale === "zh" ? "全部职位" : "All roles"}</a>
            <nav aria-label={locale === "zh" ? "职位页面目录" : "Role page sections"}>
              <a href="#team">{locale === "zh" ? "关于团队" : "About the team"}</a>
              <a href="#responsibilities">{locale === "zh" ? "你将负责" : "What you will do"}</a>
              <a href="#requirements">{locale === "zh" ? "我们希望你" : "What we look for"}</a>
              <a href="#working-style">{locale === "zh" ? "工作方式" : "Working style"}</a>
            </nav>
          </aside>

          <div className="career-detail-body">
            <section id="team">
              <h2>{locale === "zh" ? "关于团队" : "About the team"}</h2>
              <p>{role.description[locale]}</p>
              <p>{collaboration[role.category][locale]}</p>
            </section>

            <section id="responsibilities">
              <h2>{locale === "zh" ? "你将负责" : "What you will do"}</h2>
              <ul>
                {responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section id="requirements">
              <h2>{locale === "zh" ? "我们希望你" : "What we look for"}</h2>
              <ul>
                {requirements[role.category].map((item) => <li key={item.en}>{item[locale]}</li>)}
              </ul>
            </section>

            <section id="working-style">
              <h2>{locale === "zh" ? "工作地点与方式" : "Location and working style"}</h2>
              <p>{role.mode[locale]}</p>
              <p>
                {locale === "zh"
                  ? `申请材料包括：${applicationItems.map((item) => item.zh).join("、")}。`
                  : `Application materials include ${applicationItems.map((item) => item.en).join(", ")}.`}
              </p>
            </section>

            <footer>
              <a href="/careers/search/">
                {locale === "zh" ? "查看其他职位" : "Explore other roles"}
                <ArrowRight aria-hidden="true" />
              </a>
            </footer>
          </div>
        </div>
      </article>
    </main>
  );
}
