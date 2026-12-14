import { siteConfig } from "../config";
import type { Localized } from "./content";

export type ProductId = "prima" | "platform" | "veriflow";

export type ProductUpdate = {
  id: string;
  sortDate: string;
  date: string;
  product: ProductId;
  status: Localized;
  title: Localized;
  summary: Localized;
  detail: Localized;
  href: string;
  mediaLabel: string;
  tone: ProductId;
};

export const productNames: Record<ProductId, Localized> = {
  prima: { zh: "Prima", en: "Prima" },
  platform: { zh: "Nothing Platform", en: "Nothing Platform" },
  veriflow: { zh: "OxygenVeriflow", en: "OxygenVeriflow" },
};

export const productUpdates: ProductUpdate[] = [
  {
    id: "nothing-platform-deepseek-flash-1214",
    sortDate: "2026-12-15",
    date: "2026年12月15日",
    product: "platform",
    status: { zh: "已上线", en: "Available" },
    title: {
      zh: "Nothing Platform 已支持 DeepSeek Flash 1214",
      en: "Nothing Platform now supports DeepSeek Flash 1214",
    },
    summary: {
      zh: "DeepSeek-V4.1-Flash-1214 已接入，延续 MIT 开源权重、deepseek-flash 别名与原计费口径。",
      en: "DeepSeek-V4.1-Flash-1214 is live with MIT-licensed weights, the deepseek-flash alias, and unchanged pricing.",
    },
    detail: {
      zh: "新版重点提升 Agent、终端任务、长程电脑操作与端到端耗时；现有调用代码无需修改。",
      en: "The checkpoint improves agentic work, terminal tasks, long-horizon computer use, and end-to-end latency without requiring call-site changes.",
    },
    href: "/news/nothing-platform-deepseek-flash-1214/",
    mediaLabel: "DeepSeek",
    tone: "platform",
  },
  {
    id: "prima-beta-8",
    sortDate: "2026-12-14",
    date: "2026年12月14日",
    product: "prima",
    status: { zh: "Beta 8", en: "Beta 8" },
    title: {
      zh: "Prima BetaA / BetaB 版本更新公告｜v26.0 Beta 8",
      en: "Prima BetaA / BetaB release notes | v26.0 Beta 8",
    },
    summary: {
      zh: "Harness 第二代重写、通知中心与额度面板、多端视觉统一、长上下文链路优化、Mnemosyne 升级，以及 Thanatos Preview Alpha 6 灰度开放。",
      en: "Harness rewrite, in-client notifications and quota, a unified cross-platform visual system, long-context transport improvements, Mnemosyne, and Thanatos Preview Alpha 6.",
    },
    detail: {
      zh: "Build 1078 同时面向 BetaA 与 BetaB 推送；StreamingMemo 正式升级为 Mnemosyne，并保留稳定的逐日恢复节奏。",
      en: "Build 1078 ships to BetaA and BetaB; StreamingMemo now becomes Mnemosyne while the stable daily restoration path continues.",
    },
    href: "/news/prima-beta-8/",
    mediaLabel: "Beta 8",
    tone: "prima",
  },
  {
    id: "prima-public-beta",
    sortDate: "2026-12-11",
    date: "2026年12月11日",
    product: "prima",
    status: { zh: "即将开放", en: "Opening soon" },
    title: { zh: "Prima 公测即将开始", en: "Prima public beta is opening soon" },
    summary: {
      zh: "Prima 将进入公开测试阶段，开放真实长任务与 Agent 工作流验证。",
      en: "Prima enters public beta for real long-task and agent-workflow validation.",
    },
    detail: {
      zh: "公测将继续围绕长任务连续性、工具调用和真实工作流展开验证，具体开放时间以 Prima 官网为准。",
      en: "The beta will continue validating long-task continuity, tool use, and real workflows. Timing follows the Prima website.",
    },
    href: siteConfig.productUrl,
    mediaLabel: "Prima",
    tone: "prima",
  },
  {
    id: "nothing-platform-astra",
    sortDate: "2026-12-11",
    date: "2026年12月11日",
    product: "platform",
    status: { zh: "可用", en: "Available" },
    title: {
      zh: "Nothing Platform (SG) 已支持 GPT 6.3 Astra",
      en: "Nothing Platform (SG) now supports GPT 6.3 Astra",
    },
    summary: {
      zh: "Nothing Platform 的 SG 节点现已提供 GPT 6.3 Astra 的模型调用入口。",
      en: "The Nothing Platform SG node now provides model access to GPT 6.3 Astra.",
    },
    detail: {
      zh: "现有用户在 Nothing Platform 中查看当前模型列表与接口说明后即可调用。",
      en: "Existing users can review the current model list and API documentation in Nothing Platform before calling it.",
    },
    href: "/news/nothing-platform-gpt-6-3-astra/",
    mediaLabel: "Nothing",
    tone: "platform",
  },
  {
    id: "prima-beta-test",
    sortDate: "2026-12-06",
    date: "2026年12月06日",
    product: "prima",
    status: { zh: "预告", en: "Preview" },
    title: { zh: "Prima Beta 测试即将开始", en: "Prima beta testing is opening soon" },
    summary: {
      zh: "Prima Beta 测试进入准备阶段，后续信息统一在产品官网发布。",
      en: "Prima beta testing is in preparation. Future updates will be published on the product site.",
    },
    detail: {
      zh: "测试阶段将优先验证真实任务中的上下文连续性、工具调用和任务收敛表现。",
      en: "The test phase prioritizes context continuity, tool use, and task convergence in real work.",
    },
    href: siteConfig.productUrl,
    mediaLabel: "Beta",
    tone: "prima",
  },
  {
    id: "oxygenveriflow-age-range",
    sortDate: "2026-11-30",
    date: "2026年11月30日",
    product: "veriflow",
    status: { zh: "可用", en: "Available" },
    title: {
      zh: "OxygenVeriflow 新增生物年龄区间识别",
      en: "OxygenVeriflow adds biological age-range detection",
    },
    summary: {
      zh: "新增面向合规场景的年龄区间识别能力与验证流程。",
      en: "Adds age-range detection and validation for compliance-oriented scenarios.",
    },
    detail: {
      zh: "该能力输出年龄区间而非精确年龄，适用于需要降低敏感数据暴露的人机验证与合规流程。",
      en: "The feature returns age ranges instead of exact ages for verification and compliance flows that should minimize sensitive-data exposure.",
    },
    href: siteConfig.nothingPlatformUrl,
    mediaLabel: "OV",
    tone: "veriflow",
  },
  {
    id: "prima-beta-research",
    sortDate: "2026-09-01",
    date: "2026年09月",
    product: "prima",
    status: { zh: "进行中", en: "Ongoing" },
    title: { zh: "Prima Beta 调研持续进行中", en: "Prima beta research continues" },
    summary: {
      zh: "Prima 持续邀请真实用户参与前期调研，用实际工作场景校准产品方向。",
      en: "Prima continues inviting real users into early research to calibrate the product against actual work.",
    },
    detail: {
      zh: "调研围绕使用习惯、痛点和服务期待展开，入选用户有机会提前体验产品。",
      en: "Research covers usage habits, pain points, and service expectations. Selected users may access the product early.",
    },
    href: siteConfig.betaUrl,
    mediaLabel: "Research",
    tone: "prima",
  },
  {
    id: "prima-pricing",
    sortDate: "2026-09-01",
    date: "2026年09月",
    product: "prima",
    status: { zh: "公开", en: "Published" },
    title: {
      zh: "SparkPlan 与 PrimaPlan 定价公开",
      en: "SparkPlan and PrimaPlan pricing published",
    },
    summary: {
      zh: "从免费验证到团队长任务，额度、限速、并行限制与媒体倍率已整理成完整对照表。",
      en: "Allocation, rate limits, parallel limits, and media multipliers are available in a complete comparison.",
    },
    detail: {
      zh: "正式开通前，具体额度与条款仍可能根据实际运行情况调整。",
      en: "Allocations and terms may still change before general availability.",
    },
    href: "https://prima.oxygenai.top/pricing/",
    mediaLabel: "Plans",
    tone: "prima",
  },
];
