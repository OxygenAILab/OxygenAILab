import { siteConfig } from "../config";
import type { Localized } from "./content";

export type CareerCategory = "product" | "engineering" | "business" | "lab";

export type CareerRole = {
  id: string;
  title: Localized;
  focus: Localized;
  description: Localized;
  category: CareerCategory;
  team: Localized;
  location: Localized;
  mode: Localized;
  count: number;
  email: string;
  lab?: boolean;
};

const cnMode: Localized = {
  zh: "27Q2–27Q4 远程办公；27Q4 起准备杭州公司报告",
  en: "Remote 27Q2–27Q4; prepare for Hangzhou reporting from 27Q4",
};
const labMode: Localized = {
  zh: "28Q1 起按意愿选择 CN/SG；此前远程办公",
  en: "Choose CN/SG from 28Q1; remote before that",
};

export const careerRoles: CareerRole[] = [
  {
    id: "agent-product-lead",
    title: { zh: "Agent 产品负责人", en: "Agent Product Lead" },
    focus: { zh: "Prima 主线产品与 Agent 编排", en: "Prima product and agent orchestration" },
    description: {
      zh: "负责 Prima 主线产品、工作流、Agent 编排、PrimaHub/EchoHub、计费、权限与开发者体验，并推进 Oxygen 副线产品的 ToB/ToC 方向。",
      en: "Own Prima's core product, workflows, agent orchestration, PrimaHub/EchoHub, billing, permissions, developer experience, and the ToB/ToC direction of Oxygen product lines.",
    },
    category: "product",
    team: { zh: "Prima / Oxygen", en: "Prima / Oxygen" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "backend-core",
    title: { zh: "后端核心工程师", en: "Backend Core Engineer" },
    focus: { zh: "Agent runtime 与核心服务", en: "Agent runtime and core services" },
    description: {
      zh: "构建 Agent runtime、状态机、记忆系统、工具协议、多 Agent 通信与任务持久化，并参与 OxygenAccount 等核心服务。",
      en: "Build agent runtime, state machines, memory systems, tool protocols, multi-agent communication, durable tasks, and services such as OxygenAccount.",
    },
    category: "engineering",
    team: { zh: "平台 / 核心服务", en: "Platform / Core services" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 3,
    email: siteConfig.hrEmail,
  },
  {
    id: "platform-api",
    title: { zh: "平台 & API 工程师", en: "Platform & API Engineer" },
    focus: { zh: "开放平台与租户基础设施", en: "Open platform and tenant infrastructure" },
    description: {
      zh: "负责开放 API、SDK、Webhook、权限、配额、计费底层与租户隔离，让外部团队可以稳定接入。",
      en: "Own open APIs, SDKs, webhooks, permissions, quotas, billing infrastructure, and tenant isolation for external teams.",
    },
    category: "engineering",
    team: { zh: "开放平台", en: "Open platform" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "frontend",
    title: { zh: "前端工程师", en: "Frontend Engineer" },
    focus: { zh: "编排画布、调试器与控制台", en: "Canvas, debugger, and console" },
    description: {
      zh: "实现可视化编排画布、调试器、控制台、监控面板、文档站和面向真实工作流的 Prima 前端体验。",
      en: "Build the visual orchestration canvas, debugger, console, monitoring surfaces, documentation site, and Prima frontend for real workflows.",
    },
    category: "product",
    team: { zh: "Prima 产品", en: "Prima product" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "art-modeling",
    title: { zh: "美术与建模", en: "Art & 3D Modeling" },
    focus: { zh: "产品美术与视觉表达", en: "Product art and visual expression" },
    description: {
      zh: "负责 Prima 产品美术、美学方向与 2D/3D 视觉资产，让复杂的 Agent 工作流保持清晰和克制。",
      en: "Own Prima product art, aesthetic direction, and 2D/3D assets while keeping complex agent workflows clear and restrained.",
    },
    category: "product",
    team: { zh: "设计与创意", en: "Design & creative" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 2,
    email: siteConfig.hrEmail,
  },
  {
    id: "sales",
    title: { zh: "商务 / 销售", en: "Business / Sales" },
    focus: { zh: "企业客户与渠道拓展", en: "Enterprise customers and channels" },
    description: {
      zh: "负责企业客户拓展、方案报价、商务谈判和渠道对接，把真实的 ToB 需求带回产品团队。",
      en: "Drive enterprise customer development, proposal pricing, negotiation, and channel partnerships while bringing real ToB needs back to product.",
    },
    category: "business",
    team: { zh: "商务", en: "Business" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "customer-success",
    title: { zh: "客户成功", en: "Customer Success" },
    focus: { zh: "上线、闭环与续约", en: "Launch, closure, and renewal" },
    description: {
      zh: "负责上线跟进、问题闭环、需求收集、客户培训与续约跟进，让产品交付真正变成持续使用。",
      en: "Own launch follow-up, issue closure, requirement collection, customer training, and renewals so delivery turns into sustained use.",
    },
    category: "business",
    team: { zh: "客户成功", en: "Customer success" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "technical-ops",
    title: { zh: "技术运营", en: "Technical Operations" },
    focus: { zh: "文档、社区与版本运营", en: "Docs, community, and releases" },
    description: {
      zh: "维护文档、示例库、社区、工单、内测管理、版本公告与指标看板，保持开发者信息的一致和可追踪。",
      en: "Maintain docs, examples, community, tickets, beta programs, release notes, and dashboards so developer information stays consistent and traceable.",
    },
    category: "business",
    team: { zh: "开发者运营", en: "Developer operations" },
    location: { zh: "CN · 杭州", en: "CN · Hangzhou" },
    mode: cnMode,
    count: 1,
    email: siteConfig.hrEmail,
  },
  {
    id: "lab-model-lead",
    title: { zh: "模型负责人 / 算法 Lead", en: "Model Lead / Algorithms Lead" },
    focus: { zh: "模型选型、训练策略与评测", en: "Model strategy, training, and evaluation" },
    description: {
      zh: "负责模型选型、训练策略、对齐、评测体系与优先级排期，并承担技术方案评审。",
      en: "Own model selection, training strategy, alignment, evaluation systems, prioritization, and technical design reviews.",
    },
    category: "lab",
    team: { zh: "OxygenAI Lab", en: "OxygenAI Lab" },
    location: { zh: "CN / SG", en: "CN / SG" },
    mode: labMode,
    count: 1,
    email: siteConfig.labEmail,
    lab: true,
  },
  {
    id: "lab-training-inference",
    title: { zh: "训练 & 推理工程师", en: "Training & Inference Engineer" },
    focus: { zh: "训练、推理优化与部署", en: "Training, inference, and deployment" },
    description: {
      zh: "负责数据清洗、SFT/DPO、推理优化、量化、部署、KV 缓存和后端推理服务。",
      en: "Own data cleaning, SFT/DPO, inference optimization, quantization, deployment, KV caching, and backend inference services.",
    },
    category: "lab",
    team: { zh: "OxygenAI Lab", en: "OxygenAI Lab" },
    location: { zh: "CN / SG", en: "CN / SG" },
    mode: labMode,
    count: 1,
    email: siteConfig.labEmail,
    lab: true,
  },
  {
    id: "lab-evaluation-alignment",
    title: { zh: "评测 & 对齐工程师", en: "Evaluation & Alignment Engineer" },
    focus: { zh: "自动评测、红队与安全护栏", en: "Evaluation, red teaming, and guardrails" },
    description: {
      zh: "建立自动评测集、红队流程、badcase 闭环、安全护栏和版本回归体系。",
      en: "Build automated evaluation sets, red-team processes, badcase loops, safety guardrails, and version regression systems.",
    },
    category: "lab",
    team: { zh: "OxygenAI Lab", en: "OxygenAI Lab" },
    location: { zh: "CN / SG", en: "CN / SG" },
    mode: labMode,
    count: 1,
    email: siteConfig.labEmail,
    lab: true,
  },
];

export const careerCategoryLabels: Record<CareerCategory | "all", Localized> = {
  all: { zh: "所有团队", en: "All teams" },
  product: { zh: "产品与创意", en: "Product & creative" },
  engineering: { zh: "工程与平台", en: "Engineering & platform" },
  business: { zh: "商务与运营", en: "Business & operations" },
  lab: { zh: "实验室", en: "Lab" },
};

export const applicationItems: Localized[] = [
  { zh: "中文材料（如有）", en: "Chinese material (if available)" },
  { zh: "英文全名", en: "Full name in English" },
  { zh: "简短自我介绍", en: "Brief introduction" },
  { zh: "简历", en: "Resume" },
  { zh: "作品集", en: "Portfolio" },
];
