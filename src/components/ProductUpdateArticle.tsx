import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Localized } from "../data/content";
import { useI18n } from "../i18n";
import NoiseCover from "./NoiseCover";

export type ProductArticleKind =
  | "oxygenveriflow-age-range"
  | "prima-public-beta"
  | "prima-beta-test"
  | "prima-beta-research"
  | "sparkplan-primaplan-pricing";

type ArticleSection = {
  id: string;
  title: Localized;
  paragraphs?: Localized[];
  bullets?: Localized[];
  note?: Localized;
  table?: {
    headers: Localized[];
    rows: Localized[][];
  };
};

type ArticleLink = {
  label: Localized;
  href: string;
};

type ProductArticle = {
  title: Localized;
  deck: Localized;
  lead: Localized;
  date: Localized;
  status: Localized;
  kicker: Localized;
  label: string;
  variant: 1 | 2 | 3 | 4 | 5;
  sections: ArticleSection[];
  cta: {
    label: Localized;
    href: string;
    copy: Localized;
  };
  sources: ArticleLink[];
};

const articles: Record<ProductArticleKind, ProductArticle> = {
  "oxygenveriflow-age-range": {
    title: {
      zh: "OxygenVeriflow 新增生物年龄区间识别",
      en: "OxygenVeriflow adds experimental age range detection",
    },
    deck: {
      zh: "OV-01 将年龄估算留在浏览器本地，服务端只接收派生摘要，并把年龄区间与法定年龄、KYC 和活体认证明确分开。",
      en: "OV-01 keeps age inference in the browser, sends only derived summaries to the server, and separates age ranges from legal-age, KYC, and liveness decisions.",
    },
    lead: {
      zh: "这是一个实验预览，不是法定年龄或实名结论。它能回答“画面中的年龄大致落在哪一段”，不能回答“这个人是否已经达到某个法律门槛”。",
      en: "This is an experimental preview, not a legal-age or identity conclusion. It can estimate a broad age range; it cannot determine whether someone has crossed a legal threshold.",
    },
    date: { zh: "2026年11月30日", en: "30 November 2026" },
    status: { zh: "实验预览", en: "Experimental preview" },
    kicker: { zh: "产品", en: "Product" },
    label: "OV-01",
    variant: 3,
    sections: [
      {
        id: "why-range",
        title: {
          zh: "为什么先返回年龄区间，而不是精确年龄",
          en: "Why start with a range, not an exact age",
        },
        paragraphs: [
          {
            zh: "许多年龄门禁只需要判断用户是否接近或达到一个阈值，并不需要取得出生日期、证件号码或一个看似精确的年龄数字。精确值会扩大敏感数据的暴露面，也容易让使用者误把模型估计当成身份事实。",
            en: "Many age gates only need to know whether a user is near or above a threshold. They do not need a birth date, identity number, or an apparently precise age. Exact values increase sensitive-data exposure and invite users to mistake model output for identity fact.",
          },
          {
            zh: "OV-01 因此输出区间、置信度、样本数量、动作质量与画面质量，不输出出生日期，也不把单次结果写入用户档案。年龄区间用于后续风险判断，而不是直接替代合规核验。",
            en: "OV-01 therefore returns a range, confidence, sample count, motion quality, and image quality. It does not return a birth date or attach a single result to a user profile. The range is an input to later risk handling, not a replacement for compliance verification.",
          },
        ],
      },
      {
        id: "pipeline",
        title: {
          zh: "原始画面留在浏览器，服务端只收摘要",
          en: "Frames stay in the browser; the server receives summaries",
        },
        paragraphs: [
          {
            zh: "用户在明确同意后才请求摄像头。页面先加载模型，再要求正脸进入画面，并按随机顺序完成左、右、上、下转头动作。MediaPipe Face Landmarker 负责姿态与采集质量，face-api.js 对多个稳定帧进行年龄采样。",
            en: "The camera is requested only after explicit consent. The page loads its models, asks the user to center their face, and then requests a randomized left, right, up, and down sequence. MediaPipe Face Landmarker checks pose and capture quality while face-api.js samples age across stable frames.",
          },
        ],
        table: {
          headers: [
            { zh: "处理层", en: "Layer" },
            { zh: "处理内容", en: "Data processed" },
            { zh: "默认边界", en: "Default boundary" },
          ],
          rows: [
            [
              { zh: "浏览器本地", en: "Browser" },
              { zh: "摄像头帧、脸部关键点、多次年龄采样", en: "Camera frames, landmarks, repeated age samples" },
              { zh: "原始画面与模板不上传、不落盘", en: "No raw media or template upload or persistence" },
            ],
            [
              { zh: "OV-01 服务端", en: "OV-01 server" },
              { zh: "年龄区间、置信度、动作与质量摘要", en: "Age range, confidence, motion and quality summaries" },
              { zh: "只保存派生指标与会话阶段事件", en: "Stores derived metrics and session-stage events only" },
            ],
            [
              { zh: "法定年龄 / KYC", en: "Legal age / KYC" },
              { zh: "权威 Provider 结果或经确认的出生日期", en: "Authoritative provider result or confirmed birth date" },
              { zh: "当前未配置，接口返回不可用", en: "Not configured; the interface reports unavailable" },
            ],
            [
              { zh: "持续人脸模板 / 1:N", en: "Persistent face template / 1:N" },
              { zh: "长期 Embedding 或生物特征模板", en: "Long-lived embeddings or biometric templates" },
              { zh: "未实现，不作为默认产品能力", en: "Not implemented and not a default capability" },
            ],
          ],
        },
        note: {
          zh: "服务端事件、年龄摘要和会话标识仍应按个人信息保护；不上传原始画面并不等于整个流程不涉及个人信息。",
          en: "Server events, age summaries, and session identifiers are still personal data. Not uploading frames does not make the rest of the workflow anonymous.",
        },
      },
      {
        id: "meaning",
        title: {
          zh: "这个结果能说明什么，不能说明什么",
          en: "What the result does and does not mean",
        },
        bullets: [
          {
            zh: "它可以验证动作引导、模型加载、年龄多帧采样、区间聚合与质量门禁能否组成稳定实验链路。",
            en: "It can test whether motion guidance, model loading, multi-frame age sampling, range aggregation, and quality gates form a stable experimental path.",
          },
          {
            zh: "它不能给出法定年龄、未成年人判定、身份一致性、实名结果或认证级活体结论。",
            en: "It cannot produce legal age, a minor/adult determination, identity matching, a real-name result, or certified liveness.",
          },
          {
            zh: "随机转头只能提高采集成本，不能可靠抵御预录视频、虚拟摄像头、屏幕翻拍或高保真注入。",
            en: "Randomized head movement raises capture cost, but it cannot reliably stop prerecorded video, virtual cameras, screen replay, or high-fidelity injection.",
          },
        ],
        note: {
          zh: "当前响应固定包含 experimental=true、legalAgeEligible=false、certifiedPresentationAttackDetection=false 与 legalAgeSource=not_verified。",
          en: "Current responses always include experimental=true, legalAgeEligible=false, certifiedPresentationAttackDetection=false, and legalAgeSource=not_verified.",
        },
      },
      {
        id: "privacy",
        title: {
          zh: "隐私与公平性仍是上线门槛",
          en: "Privacy and fairness remain release gates",
        },
        paragraphs: [
          {
            zh: "OV-01 不保存原始视频、单帧图像、裁剪人脸、Embedding、人脸模板或音频。腾讯云、阿里云、蚂蚁数科、Persona 与人工复核适配器虽然已经预留，但目前全部 configured=false；KYC 启动和回调接口在配置完成前返回 501。",
            en: "OV-01 does not store raw video, frames, face crops, embeddings, templates, or audio. Adapters for Tencent Cloud, Alibaba Cloud, Ant Digital, Persona, and manual review are reserved, but all currently report configured=false. KYC start and callback routes return 501 until configuration is complete.",
          },
          {
            zh: "公开预训练年龄模型尚未针对中国大陆、东南亚、不同肤色、眼镜、化妆、低端 Android 与弱光环境进行独立校准。任何结果都不能直接用于拒绝服务、封禁账号或永久记录年龄。",
            en: "The public pretrained age model has not been independently calibrated for mainland Chinese and Southeast Asian users, different skin tones, glasses, makeup, low-end Android devices, or low-light conditions. No result should directly deny access, ban an account, or permanently record age.",
          },
        ],
      },
      {
        id: "availability",
        title: {
          zh: "当前可用范围",
          en: "Current availability",
        },
        paragraphs: [
          {
            zh: "实验入口位于 test-ov01.oxygenai.top，运行在 LAX 的独立服务中。生产 captcha.oxygenai.top 的 Challenge 服务没有被替换；veriflow.oxygenai.top 目前是品牌别名，不等于年龄实验入口。",
            en: "The lab is available at test-ov01.oxygenai.top on an isolated LAX service. The production Challenge service at captcha.oxygenai.top has not been replaced; veriflow.oxygenai.top is currently a brand alias, not the age-lab entry.",
          },
          {
            zh: "所有实验 JSON 请求使用 X-Oxygen-Veriflow-API-Version: 0.1-lab。只有当独立人群校准、Provider 合同、数据区域、删除与申诉路径全部完成，才可能评估受控年龄门禁；这些条件目前没有全部满足。",
            en: "Experimental JSON requests use X-Oxygen-Veriflow-API-Version: 0.1-lab. A controlled age gate can be evaluated only after independent population calibration, provider contracts, data-region review, deletion, and appeals are complete. Those conditions are not all met today.",
          },
        ],
      },
    ],
    cta: {
      label: { zh: "进入 OV-01 实验", en: "Open the OV-01 lab" },
      href: "https://test-ov01.oxygenai.top/lab/age",
      copy: {
        zh: "实验需要摄像头与浏览器端模型加载。请先阅读页面中的处理说明；需要继续使用非人脸路径时，不应把拒绝摄像头直接视为拒绝服务的理由。",
        en: "The lab requires a camera and browser-side models. Read the processing notice first, and do not treat a refused camera as sufficient reason to deny a service.",
      },
    },
    sources: [
      {
        label: { zh: "OV-01 实验入口", en: "OV-01 lab" },
        href: "https://test-ov01.oxygenai.top/lab/age",
      },
      {
        label: { zh: "OV-01 OpenAPI", en: "OV-01 OpenAPI" },
        href: "https://test-ov01.oxygenai.top/openapi.veriflow-lab.json",
      },
      {
        label: { zh: "OV-01 能力与边界元信息", en: "OV-01 capability metadata" },
        href: "https://test-ov01.oxygenai.top/api/ov/meta",
      },
      {
        label: { zh: "人脸识别技术应用安全管理办法", en: "China face-recognition security rules" },
        href: "https://www.gov.cn/zhengce/zhengceku/202503/content_7016075.htm",
      },
    ],
  },
  "prima-public-beta": {
    title: {
      zh: "Prima 公测即将开始",
      en: "Prima public beta is opening soon",
    },
    deck: {
      zh: "公测面向更广的真实用户，重点验证长任务连续性、工具调用与真实工作流。它与 BetaA、BetaB 两条测试分支不是同一阶段。",
      en: "The public beta expands access to real users and focuses on long-task continuity, tool use, and real workflows. It is not the same stage as the BetaA and BetaB test branches.",
    },
    lead: {
      zh: "截至本条更新，公测预约入口已开放；实际开通时间、资格与可用能力以 Prima 官网通知为准。",
      en: "The reservation entry is open as of this update. Activation timing, eligibility, and available capabilities follow the official Prima notice.",
    },
    date: { zh: "2026年12月11日", en: "11 December 2026" },
    status: { zh: "预约开放", en: "Reservations open" },
    kicker: { zh: "产品", en: "Product" },
    label: "Prima β",
    variant: 4,
    sections: [
      {
        id: "stages",
        title: {
          zh: "先把测试分支与公测分开",
          en: "Separate test branches from the public beta",
        },
        table: {
          headers: [
            { zh: "阶段", en: "Stage" },
            { zh: "目标", en: "Goal" },
            { zh: "参与者", en: "Participants" },
          ],
          rows: [
            [
              { zh: "BetaA / BetaB", en: "BetaA / BetaB" },
              { zh: "验证 Harness 重构、功能裁剪与每日恢复节奏", en: "Validate the Harness rewrite, feature scope, and daily restoration cadence" },
              { zh: "受控测试人员与指定反馈样本", en: "Controlled testers and selected feedback samples" },
            ],
            [
              { zh: "公测", en: "Public beta" },
              { zh: "在更广的真实工作中检验长任务、工具调用与收敛能力", en: "Test long tasks, tool use, and convergence in a wider set of real workflows" },
              { zh: "通过官网预约并按通知获得资格的用户", en: "Users who reserve through the site and receive an activation notice" },
            ],
          ],
        },
        note: {
          zh: "“Beta 测”不会自动等于“公测”。两条线共享部分产品质量目标，但参与范围、发布节奏和可用功能不同。",
          en: "A beta-branch test does not automatically mean a public beta. The two tracks share quality goals but differ in audience, release cadence, and available features.",
        },
      },
      {
        id: "focus",
        title: {
          zh: "公测会重点看什么",
          en: "What the public beta will measure",
        },
        bullets: [
          {
            zh: "长任务能否在多次工具调用、等待和恢复后继续保持上下文与目标。",
            en: "Whether a long task keeps its context and objective through repeated tool calls, waits, and recovery.",
          },
          {
            zh: "用户是否能看懂任务当前处于理解、执行、等待确认还是失败恢复阶段。",
            en: "Whether users can tell whether a task is understanding, executing, waiting for confirmation, or recovering from failure.",
          },
          {
            zh: "输入框、通知、额度与工作区切换是否足以支撑连续使用，而不是只完成一次演示。",
            en: "Whether the composer, notifications, usage view, and workspace switching support sustained work rather than a single demo.",
          },
          {
            zh: "真实失败能否被记录成可复现样本，并转化为后续修复与评测任务。",
            en: "Whether real failures become reproducible samples that feed repair and evaluation work.",
          },
        ],
      },
      {
        id: "entry",
        title: {
          zh: "如何进入",
          en: "How access works",
        },
        paragraphs: [
          {
            zh: "用户从 Prima 官网进入公测预约页，完成预约后等待通知。开放资格、账号要求、客户端版本和额度会根据当前测试容量确定，不会因为提交预约就自动获得全部能力。",
            en: "Users enter the public-beta reservation page from the Prima site and wait for an activation notice after reserving. Eligibility, account requirements, client version, and allocation depend on current test capacity. Submitting a reservation does not grant every capability automatically.",
          },
          {
            zh: "公测仍属于测试阶段，不等于正式版或无限额度。等待时间、失败重试、功能回退、额度变化与部分能力暂不可用都会继续出现。",
            en: "The public beta remains a test phase, not general availability or unlimited usage. Waits, retries, feature rollback, allocation changes, and temporarily unavailable capabilities will still occur.",
          },
        ],
      },
      {
        id: "feedback",
        title: {
          zh: "反馈会如何使用",
          en: "How feedback will be used",
        },
        paragraphs: [
          {
            zh: "反馈优先记录任务类型、断点位置、使用的工具、复现步骤、客户端版本与结果是否符合预期。个人信息不会被公开展示；敏感工作区与私有资料也不应作为默认训练素材。",
            en: "Feedback should capture task type, failure point, tools used, reproduction steps, client version, and whether the result met expectations. Personal information is not displayed publicly, and sensitive workspaces or private material should not become default training data.",
          },
          {
            zh: "我们会把“偶尔成功”和“稳定可用”分开记录。只有同类任务在明确条件下能够重复完成，才会被视为产品能力，而不是演示结果。",
            en: "We separate occasional success from stable availability. A capability is treated as real only when similar tasks can be repeated under stated conditions, not merely demonstrated once.",
          },
        ],
      },
    ],
    cta: {
      label: { zh: "查看 Prima 公测预约", en: "View Prima beta reservations" },
      href: "https://prima.oxygenai.top/reservation/",
      copy: {
        zh: "预约页会显示当前开放状态与倒计时。实际客户端、账号和额度要求以通知为准。",
        en: "The reservation page shows the current status and countdown. Client, account, and allocation requirements follow the activation notice.",
      },
    },
    sources: [
      {
        label: { zh: "Prima 公测预约", en: "Prima beta reservations" },
        href: "https://prima.oxygenai.top/reservation/",
      },
      {
        label: { zh: "Prima Beta 8 版本更新公告", en: "Prima Beta 8 release notes" },
        href: "/news/prima-beta-8/",
      },
      {
        label: { zh: "Prima 官网", en: "Prima website" },
        href: "https://prima.oxygenai.top/",
      },
    ],
  },
  "prima-beta-test": {
    title: {
      zh: "Prima Beta 测试即将开始",
      en: "Prima beta testing is opening soon",
    },
    deck: {
      zh: "BetaA 与 BetaB 用受控版本验证 Harness 重构、工作流稳定性和每日修复节奏，为后续公测准备更干净的基线。",
      en: "BetaA and BetaB use controlled builds to validate the Harness rewrite, workflow stability, and daily repair cadence before a wider public beta.",
    },
    lead: {
      zh: "这是一条测试分支公告，不是公测开放通知。测试重点不是功能数量，而是任务能否连续完成、失败能否被定位、修复能否被重复验证。",
      en: "This is a test-branch announcement, not a public-beta opening. The focus is not feature count, but whether tasks complete continuously, failures can be located, and repairs can be repeatedly verified.",
    },
    date: { zh: "2026年12月6日", en: "6 December 2026" },
    status: { zh: "测试进行中", en: "Testing in progress" },
    kicker: { zh: "产品", en: "Product" },
    label: "Prima Beta",
    variant: 2,
    sections: [
      {
        id: "purpose",
        title: {
          zh: "测试分支先解决基础稳定性",
          en: "The test branch starts with foundational stability",
        },
        paragraphs: [
          {
            zh: "BetaA 与 BetaB 面向同一代 Harness，但承担不同节奏的验证任务。它们用于检查输入、任务执行、工具调用、通知、额度显示和跨端界面在每日构建中的一致性。",
            en: "BetaA and BetaB target the same Harness generation under different validation cadences. They check consistency across input, task execution, tool use, notifications, usage display, and cross-platform interface work in daily builds.",
          },
          {
            zh: "为了按时形成可用基线，测试版本会主动隐藏尚未稳定的非基础功能。暂时缺失不等于永久下线，但也不会为了保持功能列表完整而带病发布。",
            en: "To produce a usable baseline on schedule, test builds deliberately hide non-foundational features that are not yet stable. Temporary removal is not permanent retirement, but incomplete features are not shipped merely to keep a feature list intact.",
          },
        ],
      },
      {
        id: "coverage",
        title: {
          zh: "测试覆盖的六类问题",
          en: "Six classes of problems under test",
        },
        bullets: [
          {
            zh: "输入：长文本、续写、编辑、提交与重新进入任务时是否丢状态。",
            en: "Input: whether state survives long text, continuation, editing, submission, and task re-entry.",
          },
          {
            zh: "执行：工具调用失败、等待确认和网络波动后能否继续。",
            en: "Execution: whether work can continue after tool failure, confirmation waits, and network changes.",
          },
          {
            zh: "可观察性：用户是否能判断任务正在做什么、为什么等待、失败在哪里。",
            en: "Observability: whether users can tell what the task is doing, why it is waiting, and where it failed.",
          },
          {
            zh: "恢复：应用重启、版本更新和上下文压缩后，任务是否仍可追踪。",
            en: "Recovery: whether a task remains traceable after an app restart, version update, or context compression.",
          },
          {
            zh: "多端：移动端验证过的布局与交互能否稳定映射到桌面端。",
            en: "Cross-platform: whether layouts and interaction patterns proven on mobile map safely to desktop.",
          },
          {
            zh: "服务：模型链路变化是否引入新的等待、额度或长上下文问题。",
            en: "Service: whether model-route changes introduce new latency, allocation, or long-context defects.",
          },
        ],
      },
      {
        id: "delta",
        title: {
          zh: "Beta 8 提供的最新基线",
          en: "The latest baseline from Beta 8",
        },
        paragraphs: [
          {
            zh: "v26.0 Beta 8（Build 1078）同时面向 BetaA 与 BetaB 推送。它包含 Harness 前端与周边后端重构、内置通知中心、额度面板、输入框底层重构、多端视觉统一与模型服务链路优化。",
            en: "v26.0 Beta 8 (Build 1078) ships to both BetaA and BetaB. It includes the Harness frontend and supporting backend rewrite, built-in notifications, usage view, composer redesign, cross-platform visual alignment, and model-service transport improvements.",
          },
          {
            zh: "该版本的定时任务模块被临时移除，StreamingMemo 升级为 Mnemosyne，并开放 Thanatos Preview Alpha 6 的灰度测试。完整范围、追踪工单与限制应阅读版本公告，不能只看功能标题。",
            en: "Scheduled tasks are temporarily removed in this build, StreamingMemo is replaced by Mnemosyne, and Thanatos Preview Alpha 6 enters gradual testing. Read the full release note for scope, tracking issues, and limitations rather than relying on feature headlines.",
          },
        ],
      },
      {
        id: "boundaries",
        title: {
          zh: "测试版不等于正式可用",
          en: "A test build is not general availability",
        },
        bullets: [
          {
            zh: "版本号、默认功能、额度与可用模型可能按测试分支变化。",
            en: "Version numbers, default features, allocation, and available models may change by test branch.",
          },
          {
            zh: "已知缺陷与暂时缺失的功能必须结合当次版本公告阅读。",
            en: "Known defects and temporarily missing features must be read together with the corresponding release note.",
          },
          {
            zh: "反馈应包含版本、复现步骤、预期结果与实际结果，避免只写“失败了”。",
            en: "Feedback should include version, reproduction steps, expected result, and actual result rather than only saying that something failed.",
          },
        ],
      },
    ],
    cta: {
      label: { zh: "阅读 Beta 8 完整公告", en: "Read the full Beta 8 notes" },
      href: "/news/prima-beta-8/",
      copy: {
        zh: "版本公告列出本轮新增、暂时下线、升级与灰度范围。",
        en: "The release note lists additions, temporary removals, upgrades, and gradual-rollout scope for this build.",
      },
    },
    sources: [
      {
        label: { zh: "Prima Beta 8 版本更新公告", en: "Prima Beta 8 release notes" },
        href: "/news/prima-beta-8/",
      },
      {
        label: { zh: "Prima 公测预约", en: "Prima beta reservations" },
        href: "https://prima.oxygenai.top/reservation/",
      },
      {
        label: { zh: "Prima 下载与版本说明", en: "Prima download and version details" },
        href: "https://prima.oxygenai.top/download/",
      },
    ],
  },
  "prima-beta-research": {
    title: {
      zh: "Prima Beta 调研持续进行中",
      en: "Prima beta research continues",
    },
    deck: {
      zh: "调研从真实工作出发，记录用户在哪里重复解释、切换工具、等待结果或放弃任务，再把这些问题变成产品与研究样本。",
      en: "The research starts from real work: where users repeat context, switch tools, wait for results, or abandon tasks. Those moments become product and research samples.",
    },
    lead: {
      zh: "参与调研不代表自动获得公测资格；调研结果也不会被当作营销好评或能力证明。",
      en: "Taking part in research does not automatically grant public-beta access, and research responses are not treated as marketing proof or capability validation.",
    },
    date: { zh: "2026年09月", en: "September 2026" },
    status: { zh: "持续开放", en: "Open ongoing" },
    kicker: { zh: "产品", en: "Product" },
    label: "Beta Research",
    variant: 1,
    sections: [
      {
        id: "questions",
        title: {
          zh: "我们想了解的不是“你想要什么功能”",
          en: "We are not only asking which feature you want",
        },
        paragraphs: [
          {
            zh: "问卷与访谈围绕已经发生的工作展开：任务从哪里开始，使用了哪些资料与工具，在哪里需要重复解释，什么时候需要人工检查，失败后如何恢复，以及最终结果如何交付。",
            en: "Surveys and interviews focus on work that has already happened: where a task starts, which materials and tools it uses, where context must be repeated, when human checks are required, how failure is recovered, and how the result is delivered.",
          },
          {
            zh: "这比收集一组功能愿望更有用。一个真实断点能帮助我们判断问题属于输入、模型推理、工具接口、界面状态还是权限边界，也能决定它应该进入产品修复还是研究评测。",
            en: "This is more useful than collecting a list of feature wishes. A real failure point can reveal whether the problem sits in input, model reasoning, tool interfaces, interface state, or permission boundaries, and whether it belongs in product repair or research evaluation.",
          },
        ],
      },
      {
        id: "participation",
        title: {
          zh: "大约 5 分钟，描述一项真实工作",
          en: "About five minutes to describe one real workflow",
        },
        bullets: [
          {
            zh: "你目前如何完成一项需要多次搜索、整理、写作、编码或工具调用的任务。",
            en: "How you currently complete a task that needs repeated search, synthesis, writing, coding, or tool use.",
          },
          {
            zh: "哪些步骤最耗时，哪些步骤必须由你亲自检查，哪些错误最难被发现。",
            en: "Which steps take the most time, which require your direct review, and which errors are hardest to notice.",
          },
          {
            zh: "如果允许一个智能体持续工作数小时，你最担心它在中途丢失什么。",
            en: "If an agent could work for hours, what are you most concerned it would lose along the way.",
          },
          {
            zh: "你愿意提供哪些去标识化材料来帮助复现问题；敏感资料可以拒绝提供。",
            en: "Which de-identified materials you are willing to provide to reproduce the problem. Sensitive material can be withheld.",
          },
        ],
      },
      {
        id: "use",
        title: {
          zh: "反馈如何进入产品",
          en: "How feedback enters the product",
        },
        table: {
          headers: [
            { zh: "反馈形态", en: "Feedback form" },
            { zh: "用途", en: "Use" },
            { zh: "不会做什么", en: "What we will not do" },
          ],
          rows: [
            [
              { zh: "流程描述与访谈", en: "Workflow description and interviews" },
              { zh: "识别重复解释、等待与人工检查成本", en: "Identify repeated context, waiting, and manual-review cost" },
              { zh: "公开展示个人信息或原始工作材料", en: "Publicly display personal data or original work material" },
            ],
            [
              { zh: "可复现失败样本", en: "Reproducible failure sample" },
              { zh: "进入产品修复、回归测试或研究评测", en: "Feed product repair, regression tests, or research evaluation" },
              { zh: "用单个案例宣称普遍能力", en: "Use one case to claim general capability" },
            ],
            [
              { zh: "参与意愿", en: "Interest in participation" },
              { zh: "在符合条件时联系后续研究与测试", en: "Contact users for later research and testing when eligible" },
              { zh: "保证入选或承诺固定奖励", en: "Guarantee selection or promise fixed rewards" },
            ],
          ],
        },
      },
      {
        id: "privacy",
        title: {
          zh: "材料边界",
          en: "Material boundaries",
        },
        paragraphs: [
          {
            zh: "请不要提交不必要的密码、密钥、身份证件、医疗记录、客户隐私或未获授权的企业材料。需要描述失败时，可以先去除姓名、地址、账号、业务机密和可识别关系。",
            en: "Do not submit unnecessary passwords, keys, identity documents, medical records, customer data, or unauthorized company material. When describing a failure, remove names, addresses, accounts, business secrets, and identifying relationships first.",
          },
          {
            zh: "调研反馈用于服务运行、产品研究、体验改进与测试招募。入选用户可能提前体验部分能力，但具体版本、额度和时长仍取决于当次测试安排。",
            en: "Research feedback is used to run the service, support product research, improve the experience, and recruit testers. Selected users may preview some capabilities, but version, allocation, and duration depend on the current test arrangement.",
          },
        ],
      },
    ],
    cta: {
      label: { zh: "参与 Prima Beta 调研", en: "Join Prima beta research" },
      href: "https://prima.oxygenai.top/beta/",
      copy: {
        zh: "入口会转至当前有效的 Prima 测试或预约页面。",
        en: "The entry redirects to the current Prima testing or reservation page.",
      },
    },
    sources: [
      {
        label: { zh: "Prima Beta 调研入口", en: "Prima beta research entry" },
        href: "https://prima.oxygenai.top/beta/",
      },
      {
        label: { zh: "Prima 公测预约", en: "Prima beta reservations" },
        href: "https://prima.oxygenai.top/reservation/",
      },
      {
        label: { zh: "Prima 隐私说明", en: "Prima privacy note" },
        href: "https://prima.oxygenai.top/privacy/",
      },
    ],
  },
  "sparkplan-primaplan-pricing": {
    title: {
      zh: "SparkPlan 与 PrimaPlan 定价公开",
      en: "SparkPlan and PrimaPlan pricing published",
    },
    deck: {
      zh: "从免费验证到长任务与团队额度，Prima 把积分、速率、并行、媒体倍率和 Credit+ 加购包放在同一套可比较的规则里。",
      en: "From free validation to long-task and team allocation, Prima now presents credits, rate limits, concurrency, media multipliers, and Credit+ add-ons under one comparison.",
    },
    lead: {
      zh: "定价表展示当前公开口径；正式开通、最终额度与条款仍可能根据实际运行情况调整。",
      en: "The pricing table reflects the current published position. Activation, final allocation, and terms may still change with production experience.",
    },
    date: { zh: "2026年09月", en: "September 2026" },
    status: { zh: "已公开", en: "Published" },
    kicker: { zh: "产品", en: "Product" },
    label: "Plans",
    variant: 5,
    sections: [
      {
        id: "families",
        title: {
          zh: "三组产品，而不是一张无限叠加的价目表",
          en: "Three plan families, not an unlimited stack of prices",
        },
        table: {
          headers: [
            { zh: "方案族", en: "Family" },
            { zh: "当前范围", en: "Current range" },
            { zh: "主要区别", en: "Primary difference" },
          ],
          rows: [
            [
              { zh: "SparkPlan", en: "SparkPlan" },
              { zh: "Free 到 Pro，0–149.9 元/月", en: "Free to Pro, CNY 0–149.9 per month" },
              { zh: "从免费验证到高频个人与小型团队工作流", en: "From free validation to high-frequency individual and small-team workflows" },
            ],
            [
              { zh: "PrimaPlan", en: "PrimaPlan" },
              { zh: "Plus 2x 到 Pro 25x，199.99–3,749 元/月", en: "Plus 2x to Pro 25x, CNY 199.99–3,749 per month" },
              { zh: "大额度、全部模型、取消常规速率与并行限制", en: "Large allocation, all models, and normal rate and concurrency limits removed" },
            ],
            [
              { zh: "Credit+", en: "Credit+" },
              { zh: "100 / 500 / 1000 加购包，19.9–169.9 元", en: "100 / 500 / 1000 packs, CNY 19.9–169.9" },
              { zh: "为已有订阅补充一次性积分", en: "One-time credits for an active subscription" },
            ],
          ],
        },
        note: {
          zh: "官网同时展示人民币与美元价格。跨币种选择时应以结算页最终显示为准。",
          en: "The site lists both CNY and USD prices. The final checkout view is authoritative for the selected currency.",
        },
      },
      {
        id: "sparkplan",
        title: {
          zh: "SparkPlan：用额度、速率与并行区分使用强度",
          en: "SparkPlan: allocation, rate, and concurrency define intensity",
        },
        bullets: [
          {
            zh: "Free 提供 375 积分、3 RPM 与 1 个并行任务，媒体生成倍率为 3.5×。",
            en: "Free provides 375 credits, 3 RPM, one parallel task, and a 3.5x media-generation multiplier.",
          },
          {
            zh: "付费档位从 Free+ 到 Pro，积分、模型范围、速率与并行逐步提高，媒体倍率逐步下降到 1×。",
            en: "Paid tiers from Free+ through Pro increase credits, model access, rate, and concurrency while reducing the media multiplier to 1x.",
          },
          {
            zh: "Pro 提供 12,226 积分、75 RPM 与 25 个并行任务，适合把模型接入内部工具的小型团队。",
            en: "Pro provides 12,226 credits, 75 RPM, and 25 parallel tasks for small teams connecting models to internal tools.",
          },
        ],
      },
      {
        id: "primaplan",
        title: {
          zh: "PrimaPlan：面向长任务的大额度档位",
          en: "PrimaPlan: larger allocations for long-running work",
        },
        paragraphs: [
          {
            zh: "PrimaPlan 从 16,199 积分起步，最高公开到 315,478 积分。该方案族使用全部模型，并取消常规速率与并行限制；媒体生成统一按当前档位倍率计算。",
            en: "PrimaPlan starts at 16,199 credits and currently publishes up to 315,478 credits. The family uses all models and removes normal rate and concurrency limits; media generation follows the current plan multiplier.",
          },
          {
            zh: "这里的“团队”目前更接近“由单个账号持有的大额度订阅”。多账号共享同一 PrimaPlan 的能力仍属于后续工作，不能按现有价格表直接推断已经开放。",
            en: "At this stage, team-oriented use means a large allocation held by one account. Sharing one PrimaPlan across multiple independent accounts remains future work and should not be inferred from the current price table.",
          },
        ],
      },
      {
        id: "credits",
        title: {
          zh: "积分扣除与 Credit+ 规则",
          en: "Credit consumption and Credit+ rules",
        },
        bullets: [
          {
            zh: "Free 积分对所有账号开放；购买付费计划后，付费积分会叠加，并优先消耗免费额度。",
            en: "Free credits are available to all accounts. Paid-plan credits stack on top, and free credits are consumed first.",
          },
          {
            zh: "存在其他有效订阅时，Free 档的限速与并行限制取消，但 Free 档的其他规则继续保留。",
            en: "When another subscription is active, Free rate and concurrency limits are lifted while the other Free rules remain.",
          },
          {
            zh: "Credit+ 不能单独使用，必须搭配任意有效 Plan，并延续当前订阅的模型、限制与媒体倍率。",
            en: "Credit+ cannot be used alone. It requires an active Plan and follows that plan's models, limits, and media multiplier.",
          },
        ],
      },
      {
        id: "choosing",
        title: {
          zh: "如何选择",
          en: "How to choose",
        },
        paragraphs: [
          {
            zh: "只需要验证基础能力时，从 Free 开始；稳定使用长文本、图像或音频的个人创作者，应优先比较 Basic、Plus 与 Pro 的额度、速率和媒体倍率。需要连续运行长任务、减少并行限制时，再评估 PrimaPlan。",
            en: "Start with Free when validating basic capability. Individual creators who steadily use long text, images, or audio should compare Basic, Plus, and Pro across allocation, rate, and media multipliers. Evaluate PrimaPlan when long-running work and reduced concurrency limits become the primary constraint.",
          },
          {
            zh: "不要只看积分绝对值。模型范围、RPM、并行任务、媒体倍率和免费额度扣除顺序会共同决定同一项任务的实际成本。正式采购前应使用真实工作负载复测。",
            en: "Do not compare only the credit headline. Model access, RPM, concurrency, media multipliers, and free-credit consumption order all change the effective cost of the same task. Re-test with real workloads before purchasing.",
          },
        ],
        note: {
          zh: "本文日期保持为现有产品更新记录日期，方案与价格内容以当前 Prima 定价页为准。",
          en: "This article keeps the existing product-update date. Current plan and price details follow the live Prima pricing page.",
        },
      },
    ],
    cta: {
      label: { zh: "查看完整定价与对照表", en: "View full pricing and comparison" },
      href: "https://prima.oxygenai.top/pricing/",
      copy: {
        zh: "定价页提供所有档位、人民币与美元价格、积分、速率、并行限制与媒体倍率。",
        en: "The pricing page lists every tier with CNY and USD prices, credits, rate, concurrency, and media multipliers.",
      },
    },
    sources: [
      {
        label: { zh: "Prima 定价页", en: "Prima pricing" },
        href: "https://prima.oxygenai.top/pricing/",
      },
      {
        label: { zh: "SparkPlan 详情", en: "SparkPlan details" },
        href: "https://prima.oxygenai.top/plans/overview/",
      },
      {
        label: { zh: "PrimaPlan 详情", en: "PrimaPlan details" },
        href: "https://prima.oxygenai.top/plans/prima/",
      },
    ],
  },
};

const articleCards: Array<{
  kind: ProductArticleKind;
  href: string;
  title: Localized;
  date: Localized;
  label: string;
}> = [
  {
    kind: "oxygenveriflow-age-range",
    href: "/news/oxygenveriflow-age-range/",
    title: articles["oxygenveriflow-age-range"].title,
    date: articles["oxygenveriflow-age-range"].date,
    label: "OV-01",
  },
  {
    kind: "prima-public-beta",
    href: "/news/prima-public-beta/",
    title: articles["prima-public-beta"].title,
    date: articles["prima-public-beta"].date,
    label: "Prima β",
  },
  {
    kind: "prima-beta-test",
    href: "/news/prima-beta-test/",
    title: articles["prima-beta-test"].title,
    date: articles["prima-beta-test"].date,
    label: "Prima Beta",
  },
  {
    kind: "prima-beta-research",
    href: "/news/prima-beta-research/",
    title: articles["prima-beta-research"].title,
    date: articles["prima-beta-research"].date,
    label: "Beta Research",
  },
  {
    kind: "sparkplan-primaplan-pricing",
    href: "/news/sparkplan-primaplan-pricing/",
    title: articles["sparkplan-primaplan-pricing"].title,
    date: articles["sparkplan-primaplan-pricing"].date,
    label: "Plans",
  },
];

function ArticleTitle({ text }: { text: string }) {
  const markerIndex = text.indexOf("新增");
  if (markerIndex < 0) return text;
  return (
    <>
      {text.slice(0, markerIndex)}
      <span className="article-title-nowrap">新增</span>
      {text.slice(markerIndex + 2)}
    </>
  );
}

export default function ProductUpdateArticle({ kind }: { kind: ProductArticleKind }) {
  const { locale } = useI18n();
  const english = locale === "en";
  const article = articles[kind];
  const related = articleCards.filter((item) => item.kind !== kind).slice(0, 3);
  const external = (href: string) => href.startsWith("http");

  return (
    <main id="main" className="mnemosyne-page product-update-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{article.date[locale]} · {article.kicker[locale]} · {article.status[locale]}</p>
          <h1><ArticleTitle text={article.title[locale]} /></h1>
          <p>{article.deck[locale]}</p>
          <NoiseCover
            className="mnemosyne-hero-cover"
            title={article.title.en}
            label={article.label}
            category="product"
            variant={article.variant}
          />
        </header>

        <div className="container mnemosyne-layout">
          <aside className="mnemosyne-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {article.sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.title[locale]}</a>
            ))}
            <a href="#next">{english ? "Access and next step" : "入口与下一步"}</a>
            <a href="#sources">{english ? "Sources" : "参考来源"}</a>
          </aside>

          <div className="mnemosyne-body">
            <p><strong>{article.lead[locale]}</strong></p>

            {article.sections.map((section, index) => (
              <section id={section.id} key={section.id}>
                <h2><span>{String(index + 1).padStart(2, "0")}</span>{section.title[locale]}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={`${section.id}-${paragraph.en}`}>{paragraph[locale]}</p>
                ))}
                {section.bullets ? (
                  <ul className="mnemosyne-list">
                    {section.bullets.map((item) => <li key={`${section.id}-${item.en}`}>{item[locale]}</li>)}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="mnemosyne-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => <th key={header.en}>{header[locale]}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.map((cell) => cell.en).join("|")}>
                            {row.map((cell) => <td key={cell.en}>{cell[locale]}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.note ? <p className="mnemosyne-note">{section.note[locale]}</p> : null}
              </section>
            ))}

            <section id="next">
              <h2><span>{String(article.sections.length + 1).padStart(2, "0")}</span>{english ? "Access and next step" : "入口与下一步"}</h2>
              <p>{article.cta.copy[locale]}</p>
              <p>
                <a
                  className="button primary"
                  href={article.cta.href}
                  target={external(article.cta.href) ? "_blank" : undefined}
                  rel={external(article.cta.href) ? "noopener noreferrer" : undefined}
                >
                  {article.cta.label[locale]}
                  <ArrowRight aria-hidden="true" />
                </a>
              </p>
            </section>

            <section id="sources">
              <h2><span>{String(article.sections.length + 2).padStart(2, "0")}</span>{english ? "Sources" : "参考来源"}</h2>
              <ul className="mnemosyne-list">
                {article.sources.map((source) => (
                  <li key={`${source.href}-${source.label.en}`}>
                    <a
                      href={source.href}
                      target={external(source.href) ? "_blank" : undefined}
                      rel={external(source.href) ? "noopener noreferrer" : undefined}
                    >
                      {source.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>

      <section className="container mnemosyne-related">
        <header>
          <h2>{english ? "Continue reading" : "继续阅读"}</h2>
          <a href="/news/product-releases/">{english ? "View all" : "查看全部"}</a>
        </header>
        <div>
          {related.map((item) => (
            <a href={item.href} key={item.kind}>
              <NoiseCover title={item.title.en} label={item.label} category="product" />
              <h3>{item.title[locale]}</h3>
              <p>{english ? "Product" : "产品"} · {item.date[locale]}</p>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
