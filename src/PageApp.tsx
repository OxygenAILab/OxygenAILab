import { useEffect, type ReactNode } from "react";
import { useI18n } from "./i18n";
import { Footer, Header, type PageKey } from "./components/Chrome";
import PageMotion from "./components/Motion";
import PageTransitions from "./components/PageTransitions";
import RegionBanner from "./components/RegionBanner";

const pageTitles: Partial<Record<PageKey, { zh: string; en: string }>> = {
  about: { zh: "关于我们 · OxygenAI", en: "About · OxygenAI" },
  model: { zh: "模型 · OxygenAI", en: "Models · OxygenAI" },
  careers: { zh: "工作机会 · OxygenAI", en: "Careers · OxygenAI" },
  research: { zh: "研究 · OxygenAI", en: "Research · OxygenAI" },
  "research-index": { zh: "研究索引 · OxygenAI", en: "Research index · OxygenAI" },
  tanatos: { zh: "Clio · Thanatos · OxygenAI", en: "Clio · Thanatos · OxygenAI" },
  "thanatos-article": { zh: "Thanatos 已投入实验 · OxygenAI", en: "Thanatos enters experimentation · OxygenAI" },
  "mnemosyne-article": { zh: "隆重介绍 Mnemosyne 技术 · OxygenAI", en: "Introducing Mnemosyne · OxygenAI" },
  "ariadne-article": { zh: "隆重介绍 Ariadne 技术 · OxygenAI", en: "Introducing Ariadne · OxygenAI" },
  "prima-beta-8": { zh: "Prima Beta 8 版本更新公告 · OxygenAI", en: "Prima Beta 8 release notes · OxygenAI" },
  "odysseus-training-path": { zh: "我们正在建立自己的训练数据集和训练路径 · OxygenAI", en: "Building our own training datasets and training path · OxygenAI" },
  "nothing-platform-astra": { zh: "Nothing Platform (SG) 已支持 GPT 6.3 Astra · OxygenAI", en: "Nothing Platform supports GPT-6.3 Astra · OxygenAI" },
  "nothing-platform-deepseek-1214": { zh: "Nothing Platform 已支持 DeepSeek Flash 1214 · OxygenAI", en: "Nothing Platform supports DeepSeek Flash 1214 · OxygenAI" },
  "oxygenveriflow-age-range": { zh: "OxygenVeriflow 新增生物年龄区间识别 · OxygenAI", en: "OxygenVeriflow adds experimental age range detection · OxygenAI" },
  "prima-public-beta": { zh: "Prima 公测即将开始 · OxygenAI", en: "Prima public beta is opening soon · OxygenAI" },
  "prima-beta-test": { zh: "Prima Beta 测试即将开始 · OxygenAI", en: "Prima beta testing is opening soon · OxygenAI" },
  "prima-beta-research": { zh: "Prima Beta 调研持续进行中 · OxygenAI", en: "Prima beta research continues · OxygenAI" },
  "sparkplan-primaplan-pricing": { zh: "SparkPlan 与 PrimaPlan 定价公开 · OxygenAI", en: "SparkPlan and PrimaPlan pricing published · OxygenAI" },
  progress: { zh: "模型进展 · OxygenAI", en: "Model progress · OxygenAI" },
  news: { zh: "最新动态 · OxygenAI", en: "Updates · OxygenAI" },
  "product-releases": { zh: "产品最新资讯 · OxygenAI", en: "Product releases · OxygenAI" },
  "release-notes": { zh: "发布说明 · OxygenAI", en: "Release notes · OxygenAI" },
  "company-announcements": { zh: "公司动态 · OxygenAI", en: "Company announcements · OxygenAI" },
  developers: { zh: "开发者 · OxygenAI", en: "Developers · OxygenAI" },
  contact: { zh: "联系我们 · OxygenAI", en: "Contact · OxygenAI" },
  privacy: { zh: "隐私政策 · OxygenAI", en: "Privacy · OxygenAI" },
  terms: { zh: "服务条款 · OxygenAI", en: "Terms · OxygenAI" },
};

export default function PageApp({ active, children }: { active: PageKey; children: ReactNode }) {
  const { locale } = useI18n();

  useEffect(() => {
    const title = pageTitles[active]?.[locale];
    if (title) document.title = title;
  }, [active, locale]);

  return (
    <>
      <a className="skip-link" href="#main">{locale === "zh" ? "跳到主要内容" : "Skip to content"}</a>
      <RegionBanner />
      <PageTransitions />
      <PageMotion />
      <Header active={active} />
      {children}
      <Footer active={active} />
    </>
  );
}
