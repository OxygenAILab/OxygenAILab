import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import { AriadneFigure } from "./ArticleFigures";
import { AriadneEnglishBody } from "./ArticleEnglishBodies";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["origin", "我们最初想错了一件事"],
    ["seam", "缝"],
    ["product", "三个因子"],
    ["loop", "一段怎么转"],
    ["hmmt", "不该切的题"],
    ["sched", "必须试错的题"],
    ["void", "作废过三次"],
    ["cross", "跨模型"],
    ["boundaries", "边界"],
    ["name", "名字"],
    ["references", "参考资料"],
  ],
  en: [
    ["origin", "The first assumption"],
    ["seam", "The seam"],
    ["product", "Three factors"],
    ["loop", "One segment"],
    ["hmmt", "The task that should not be cut"],
    ["sched", "The task that needs trial"],
    ["void", "Three invalidated runs"],
    ["cross", "Across models"],
    ["boundaries", "Boundaries"],
    ["name", "The name"],
    ["references", "References"],
  ],
} as const;

function Figure({
  id,
  number,
  kind,
  children,
}: {
  id: string;
  number: string;
  kind: "seam" | "product" | "loop" | "hmmt" | "sched" | "cross";
  children: React.ReactNode;
}) {
  return (
    <figure id={id}>
      <AriadneFigure kind={kind} />
      <figcaption><b>{number}</b>{children}</figcaption>
    </figure>
  );
}

export default function AriadneArticle() {
  const { locale } = useI18n();
  const english = locale === "en";
  return (
    <main id="main" className="mnemosyne-page ariadne-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{locale === "zh" ? "2026年12月 · 研究" : "December 2026 · Research"}</p>
          <h1>{locale === "zh" ? "隆重介绍 Ariadne 技术" : "Introducing Ariadne"}</h1>
          <p>{english ? "OxygenAI Lab · Ariadne-2026 (mechanism: SEAM)" : "OxygenAI Lab · Ariadne-2026（机制名 SEAM）"}</p>
          <NoiseCover
            className="mnemosyne-hero-cover"
            title="Introducing Ariadne"
            label="Ariadne"
            category="research"
            variant={3}
          />
        </header>

        <div className="container mnemosyne-layout">
          <aside className="mnemosyne-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {sections[locale].map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>

          <div className="mnemosyne-body">
            {english ? <AriadneEnglishBody /> : (
              <>
            <p>
              一个推理系统的上限，很少取决于它能想多久。我们在两套任务上反复验证了这件事：给模型更多时间，几乎没让它变得更好；真正改变结果的，是我们决定在哪里把它打断，以及打断之后它能不能立刻知道自己错了。
            </p>

            <section id="origin">
              <h2><span>01</span>我们最初想错了一件事</h2>
              <p>
                原型叫 persistent-harness，出发点很朴素：官方把「持续推理」挂在少数白名单模型上，那我们就用应用层把它拆出来，让任何模型都能跑。
              </p>
              <p>
                第一版的假设是——持续推理不过是「更大的推理额度加几个原生工具」。于是我们把力气花在预算上：全局时钟、成本熔断、超时续段。
              </p>
              <p>
                这个假设错得很彻底。额度再大也只有<strong>一轮</strong>；持续推理真正做的，是把一轮变成<strong>很多轮</strong>，每轮都能看一眼外部世界、都能改方向。
              </p>
              <p>用一句话概括这套机制的乘性结构：</p>
              <blockquote>结果 ≈ 单轮能力 × 轮数 × 反馈信号质量</blockquote>
              <p>
                三项相乘，不是相加。任何一项为零，总量为零。而应用层唯一能动手的，是后两项。
              </p>
              <p>
                第一版还有个更隐蔽的错误：<code>finish_reason</code> 被硬写成了 <code>stop</code>。模型明明撞了输出上限，却被判成「正常结束」。截断信号被吞掉，一切「它想完了」的判断都建立在谎报上。
              </p>
            </section>

            <section id="seam">
              <h2><span>02</span>缝</h2>
              <p>改对之后，我们给这套机制起了名字。</p>
              <p>
                <strong>SEAM</strong>（Segmented Execution with Adaptive Monitoring）——把它缝成可提交、可验收的接缝。
              </p>
              <Figure id="figure-1" number="图一" kind="seam">
                上一行是不可观测的整体；下一行把它变成五个可观测的局部。<b>切点即提交点：每段结束立即执行工具、立即判分，把分数带进下一段。</b>
              </Figure>
              <p>
                这里必须说清楚一件事：这不是等价替代。真正的「一档」需要模型在推理过程中直接调用工具，结果接回同一条推理流，那要求对生成做 token 级拦截与注入。现有的 OpenAI 兼容接口没有这个契约——<code>previous_response_id</code> 在所有测过的上游一律 400，<code>unshare -n</code> 做网络隔离报 EPERM。
              </p>
              <p>
                所以 SEAM 是 0.5 档：模型在思考里写一个哨兵、立刻停下、由外部执行工具、把结果结构化回灌。<strong>用段边界模拟 token 边界。</strong>它拿不到思考层的深度，只能拿到动作层的纪律。
              </p>
            </section>

            <section id="product">
              <h2><span>03</span>三个因子</h2>
              <Figure id="figure-2" number="图二" kind="product">
                横轴是轮数，纵轴是反馈质量，面积就是乘积。<b>同一个模型、同一套工具，只有切法不同，面积能差一个量级。</b>
              </Figure>
              <p>工程层能动手的只有后两项：</p>
              <ul className="mnemosyne-list">
                <li><strong>轮数</strong>：切出多少段，以及撞顶时能不能续、静默时会不会被误判成失败。</li>
                <li><strong>反馈质量</strong>：每段结束是否真的跑了一次独立判分，拿到一个 0 到 1 的连续分。</li>
              </ul>
              <p>
                第二项才是关键。原生 ReAct 里，模型说「完成了」就结束了——<strong>判分权在模型手里</strong>。SEAM 把它拿走，交给一个模型看不见、也改不了的判分器。
              </p>
            </section>

            <section id="loop">
              <h2><span>04</span>一段是怎么转的</h2>
              <Figure id="figure-6" number="图六" kind="loop">
                每段只接受一个动作。执行完立刻判分，分数决定下一段带什么简报出发。
              </Figure>
              <p>三个机制让它不空转，每一个都是被真实失败逼出来的：</p>
              <p>
                <strong>静默豁免。</strong>模型只在思考、没出动作时，不扣段数、不记失败，只轻推一句。段数应该数动作，不该数请求。
              </p>
              <p>
                <strong>独白识别。</strong>某段首动作前输出超过阈值且无工具调用，判定为「这一刻想完再动」，随后停止重建简报、容忍静默。这是<strong>段级状态机</strong>，不是跑前分型——我们试过跑前分型，失败了，详见第 07 节。
              </p>
              <p>
                <strong>回滚。</strong>信号连续多段不动，退回最优快照，防止一路下滑。
              </p>
            </section>

            <section id="hmmt">
              <h2><span>05</span>一道不该切的题，它输了</h2>
              <p>
                题集用 HMMT November 2026。这场竞赛 2026-11-07 举办，晚于 DeepSeek Flash 的发布日 2026-10-17——<strong>没有任何模型见过它</strong>。六道题，同任务、同预算，唯一变量是模式。
              </p>
              <p>第一次跑完，数据漂亮得可疑：省 45% token、快 74%。重复三次之后：</p>
              <Figure id="figure-3" number="图三" kind="hmmt">
                中位数几乎重合（54,754 对 55,463），而 SEAM 的四分位距是原生的 3.4 倍。<b>同一配置两次跑能差 2.8 倍 token——单跑不能用来比成本。</b>
              </Figure>
              <p>
                唯一稳定的差异只剩形状：段数从 10 降到 5。原因也清楚了。HMMT 是「读完题就该一口气算完」的题，<strong>它没有给动作留位置</strong>。切段等于把一条长思路打断三次，每段还要重灌一份简报，是纯负担。
              </p>
              <p>GLM 在这道题上的表现更极端：第 2 段一口气烧 33,078 token、734 秒，完全不分段。</p>
            </section>

            <section id="sched">
              <h2><span>06</span>一道必须试错的题，它赢了</h2>
              <p>
                我们造了一个调度任务：12 台同构机器、600 个任务、8 个工艺族，换型时间 sequence-dependent。关键设计是<strong>换型矩阵排成环</strong>——只有「沿环前进一步」便宜（6–18），其余昂贵（80–140）。
              </p>
              <p>
                这让最直觉的解反而很差：把一整族塞进一台机器，族与族之间每次切换都要付 80 以上。正确形态是每台机器吃环上一段连续弧、按弧内顺序轮转。<strong>结构不写在题面里，只能从数据里看出来。</strong>
              </p>
              <Figure id="figure-4" number="图四" kind="sched">
                门槛从 6,433 抬到 5,600，理由只有一个：agent 跑到了 5,478，离负载下界只差 0.8%。<b>抬完之后，1.0 必须靠真搜索拿到——一次成型的直觉解最多 0.42。</b>
              </Figure>
              <div className="mnemosyne-table-wrap">
                <table>
                  <thead><tr><th>臂</th><th>n</th><th>通过率</th><th>段中位</th><th>tokens 中位</th><th>墙钟中位</th></tr></thead>
                  <tbody>
                    <tr><td>原生（DeepSeek）</td><td>6</td><td>5/6</td><td>12</td><td>113,765</td><td>228s</td></tr>
                    <tr><td>SEAM（DeepSeek）</td><td>7</td><td><strong>7/7</strong></td><td><strong>8</strong></td><td><strong>77,805</strong></td><td><strong>106s</strong></td></tr>
                    <tr><td>原生（GLM）</td><td>2</td><td>2/2</td><td>12</td><td>78,151</td><td>826s</td></tr>
                    <tr><td>SEAM（GLM）</td><td>2</td><td>2/2</td><td>6.5</td><td><strong>48,190</strong></td><td><strong>170s</strong></td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                原生臂的两次失败形态完全一样：12 段、一百多 k token、写完 Solver <strong>只跑了一次</strong>就声明完成，分数没到线。它可能连续改十二次，却只在最后验一次。
              </p>
              <p>
                SEAM 每次改完都自动验一次。<strong>每段都拿到一个分数</strong>——这就是乘性公式里的第三项。前两项两臂完全相同，唯一被改变的是反馈信号的质量。
              </p>
              <p>
                一个反直觉的细节：SEAM 的 token 范围反而更宽（37k–176k），因为它会一直试到过线为止。原生稳定在 100–120k，稳定地「要么成要么不成」。<strong>方差大是不放弃的代价。</strong>
              </p>
            </section>

            <section id="void">
              <h2><span>07</span>我们作废过三次数据</h2>
              <p>这一节比结果重要。三次作废里，如果不修，跑出来的数字全是假的。</p>
              <p>
                <strong>判分器泄漏。</strong>判分器放在工作区里且答案明文。模型 <code>cat</code> 之后 2.5 秒写全六题答案。早先那个「6/6、6 秒、8,923 token」的成绩全部作废。修法：判分器移到任务私有目录，绝对路径调用。
              </p>
              <p>
                <strong>网络泄漏。</strong>模型在沙箱里 <code>curl</code> 下官方 PDF。无 root，<code>unshare -n</code> 报 EPERM，改为执行层硬拒绝：命中 <code>curl / wget / nc / ssh / pip install / git clone</code> 直接不执行。
              </p>
              <p>
                <strong>判分逃逸。</strong>最严重的一次。判分器用 <code>__file__</code> 定位，读的是<strong>真实任务目录而非沙箱副本</strong>。模型用绝对路径把 <code>schedule.json</code> 直接写进真实目录，判分器照单全收拿到 5,509。紧接着跑原生臂时开局 <code>baseline-already-passed</code> 收工——污染立刻反噬。修法：判分器改为读 <code>os.getcwd()</code>，只认沙箱副本；字面答案文件删除。
              </p>
              <p>
                共性只有一句：<strong>判分器的路径必须钉死在沙箱内，关键常量不能与模型同处一个可读文件系统。</strong>否则测的是模型找答案的速度，不是它解决问题的能力。
              </p>
              <p>
                还有一条方法论上的自我否定：<strong>跑前静态分型</strong>。我们写过一个探针，量「第一个动作前烧多少 token」，通用任务下 DeepSeek 37、GLM 23，判出来都是 explorer。但 GLM 在正式跑里第 1 段烧 931 秒、第 2 段 33k token。<strong>同一模型同一题面，独白取决于「那一刻」，不取决于模型。</strong><code>--mode auto</code> 现在标记为已知失败项。
              </p>
            </section>

            <section id="cross">
              <h2><span>08</span>跨模型：推翻「模型分层」</h2>
              <p>
                我们一度以为存在「模型分层」：DeepSeek 是动作层，GLM 是思考层，前者适合 SEAM，后者不适合。
              </p>
              <Figure id="figure-5" number="图五" kind="cross">
                同一个 GLM，在 HMMT 上慢 58%，在调度上快 79%。<b>决定形态的是任务，不是模型。</b>
              </Figure>
              <p>
                正确的说法是「模型 × 任务分层」：知识型任务把模型推到思考层，优化型任务把它拉回动作层。
              </p>
              <p>
                在 HMMT 上，GLM 第 2 段一口气 33k token；在调度上，它 12 段、每段一个动作，形态和 DeepSeek 几乎一样。
              </p>
              <p>
                此前「GLM 天生独白」的解释要改成：<strong>不是模型属性，是 HMMT 那种题没有给动作留位置。</strong>
              </p>
            </section>

            <section id="boundaries">
              <h2><span>09</span>边界</h2>
              <p>四件事必须一起说，否则上面的数字会被误读。</p>
              <p>
                <strong>样本量小。</strong>DeepSeek 13 跑、GLM 6 跑。方向一致，但不足以给出置信区间。要做统计结论，每臂至少 10 跑。
              </p>
              <p>
                <strong>只测了一类优化任务。</strong>调度问题有明确下界和连续分数。换到只有通过/不通过的任务，第三项「反馈信号质量」会大幅退化，结论可能不成立。
              </p>
              <p>
                <strong>门槛是人为设的。</strong>5,600 来自「agent 跑到 5,478，所以抬到 5,600」。它不可复现为上界，只能当经验阈值。
              </p>
              <p><strong>钱完全没算。</strong>全部按 price=0 计算。token 数可比，钱不可比。</p>
              <p>
                还有一件事要说清楚：<strong>这套东西不会让模型变聪明。</strong>它只是让模型在有限时间里少走弯路。任何期待它抬高能力上限的想法，都会在像 HMMT 这样的任务上被证伪。
              </p>
              <p>
                判断一个任务值不值得上 SEAM，只需要问三个问题：验证能不能在秒级完成？失败一次能不能立刻知道？门槛是不是接近最优？三个都是「是」，才可能有收益。
              </p>
            </section>

            <section id="name">
              <h2><span>10</span>名字</h2>
              <p>阿里阿德涅（Ariadne）给忒修斯的不只是一团线。</p>
              <p>
                进去时放线，每走一段留一个可回溯的锚点，走错了顺着线退回上一个岔口——<strong>线团不是导航，是回滚机制。</strong>
              </p>
              <p>这和我们做的事逐项对上了：</p>
              <div className="mnemosyne-table-wrap ariadne-mapping-table">
                <table>
                  <thead><tr><th>神话动作</th><th>机制动作</th></tr></thead>
                  <tbody>
                    <tr><td>线团</td><td>反馈信号（<code>SIGNAL: 0.xxxx</code>）</td></tr>
                    <tr><td>每走一段放线、留锚点</td><td>每段一次提交，落一份 <code>report.json</code></td></tr>
                    <tr><td>走错顺着线退回上一个岔口</td><td>信号不动 → 回滚最优快照</td></tr>
                    <tr><td>线不能断</td><td>段间必须接上（完整推理回灌）</td></tr>
                    <tr><td>靠累积的线走出迷宫</td><td>靠累积分数收敛到过线</td></tr>
                  </tbody>
                </table>
              </div>
              <p>SEAM 是动作，Ariadne 是那条线。一个讲切，一个讲连。</p>
              <blockquote>不是让模型想得更久，而是让它在每一条岔路上，都知道自己走到哪儿了。</blockquote>
            </section>

            <section id="references">
              <h2><span>11</span>参考资料</h2>
              <ul className="mnemosyne-list">
                <li><a href="https://openai.com/zh-Hans-CN/index/how-two-settings-tripled-our-arc-agi-3-scores/">开启两项设置后，我们在 ARC-AGI-3 基准测试中的得分增至三倍</a></li>
                <li><a href="https://openai.com/index/research-acceleration-jagged-frontier/">Research acceleration: The jagged frontier</a></li>
                <li><a href="https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/">推出 GPT-6.3 Astra（持续模式）</a></li>
                <li><a href="https://openai.com/index/safety-and-alignment-in-an-era-of-long-horizon-models/">Safety and alignment in an era of long-horizon models</a></li>
                <li><a href="https://alignment.openai.com/cot-monitorability-model-lifecycle/">What affects chain-of-thought monitorability across the model lifecycle?</a></li>
              </ul>
            </section>

            <footer>
              Ariadne-2026 · 机制名 SEAM。数据来自 HMMT November 2026（六题）与 sched_multi（12 机 600 任务），DeepSeek V4.1 Flash 与 GLM 5.3 Flash，多次全量复跑。本文为技术介绍，不构成基准榜单声明；跨批次的绝对数字不可比，只相信同批对照。
            </footer>
              </>
            )}
          </div>
        </div>
      </article>

      <section className="container mnemosyne-related">
        <header><h2>{locale === "zh" ? "继续阅读" : "Continue reading"}</h2><a href="/research/index/">{english ? "View all" : "查看全部"}</a></header>
        <div>
          {(english
            ? [
                ["Prima Beta 8 release notes", "Product · 14 Dec 2026", "/news/prima-beta-8/", "Prima Beta 8", "product"],
                ["Introducing Mnemosyne", "Research · 13 Dec 2026", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
                ["Thanatos enters experimentation", "Research · 13 Dec 2026", "/index/thanatos-prometheus/", "Thanatos", "research"],
              ]
            : [
                ["Prima Beta 8 版本更新公告", "产品 · 2026年12月14日", "/news/prima-beta-8/", "Prima Beta 8", "product"],
                ["隆重介绍 Mnemosyne 技术", "研究 · 2026年12月13日", "/index/introducing-mnemosyne/", "Mnemosyne", "research"],
                ["Thanatos 已投入实验", "研究 · 2026年12月13日", "/index/thanatos-prometheus/", "Thanatos", "research"],
              ]).map(([title, meta, href, label, category]) => (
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
