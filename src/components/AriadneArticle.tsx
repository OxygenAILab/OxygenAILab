import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import { AriadneFigure } from "./ArticleFigures";
import { AriadneEnglishBody } from "./ArticleEnglishBodies";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["origin", "问题：更多时间不等于更多有效轮次"],
    ["seam", "方法：用段边界模拟 token 边界"],
    ["product", "机制：三个乘性因子"],
    ["loop", "一段如何执行"],
    ["hmmt", "证据一：HMMT 暴露切段代价"],
    ["sched", "证据二：调度任务验证反馈价值"],
    ["void", "评测纪律：作废与证伪"],
    ["cross", "解释：任务形态比模型家族更重要"],
    ["boundaries", "适用边界"],
    ["name", "为什么叫 Ariadne"],
    ["references", "参考资料"],
  ],
  en: [
    ["origin", "Problem: more time is not more useful rounds"],
    ["seam", "Method: segment boundaries as token boundaries"],
    ["product", "Mechanism: three multiplicative factors"],
    ["loop", "How one segment runs"],
    ["hmmt", "Evidence 1: the cost of cutting HMMT"],
    ["sched", "Evidence 2: feedback quality in scheduling"],
    ["void", "Evaluation discipline: failures and falsification"],
    ["cross", "Explanation: task shape beats model family"],
    ["boundaries", "Scope"],
    ["name", "Why Ariadne"],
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
            <div className="article-summary">
              <p>
                <strong>核心发现：</strong>给模型更多时间，并不会自动带来更好的推理。Ariadne-2026（机制名 SEAM）把一次长推理拆成若干可提交、可独立判分的段；每段结束后运行工具、读取反馈，再决定继续、回滚或调整方向。
              </p>
              <p>
                结果有明确边界：SEAM 在“必须试错、能够快速验证”的优化任务上产生收益，在需要连续计算的知识型任务上没有稳定优势。<strong>它不是更强的模型，而是一套更严格的执行协议。</strong>
              </p>
            </div>
            <p>
              我们在两套任务上反复验证了同一条结论：持续推理真正改变的，不是“思考时长”，而是模型能否在多轮动作之间获得新的外部信息、纠正方向并保留可回滚的证据。
            </p>

            <section id="origin">
              <h2><span>01</span>问题：更多时间不等于更多有效轮次</h2>
              <p>
                原型叫 persistent-harness。目标很直接：把原本只对少数模型开放的持续推理能力拆到应用层，让任意兼容模型都能运行多轮任务。
              </p>
              <p>
                第一版把它理解为“更大的推理额度加几个原生工具”，工程重点因此放在预算控制上：全局时钟、成本熔断和超时续段。
              </p>
              <p>
                这个假设不成立。额度再大，原生调用仍然只有<strong>一轮</strong>；持续推理要做的是把一轮变成<strong>很多轮</strong>，并让每一轮都能读取外部结果、改变后续策略。
              </p>
              <p>用一句话概括这套机制的乘性结构：</p>
              <blockquote>结果 ≈ 单轮能力 × 轮数 × 反馈信号质量</blockquote>
              <p>
                三项相乘，不是相加。任何一项为零，总量为零。而应用层唯一能动手的，是后两项。
              </p>
              <p>
                第一版还有一个更隐蔽的错误：<code>finish_reason</code> 被硬编码为 <code>stop</code>。模型撞到输出上限时仍被记录为正常结束，截断信号因此丢失，后续关于“模型已经想完”的判断都建立在错误状态上。
              </p>
            </section>

            <section id="seam">
              <h2><span>02</span>方法：用段边界模拟 token 边界</h2>
              <p>
                修正状态判断后，我们把这套机制命名为 <strong>SEAM</strong>（Segmented Execution with Adaptive Monitoring）：在推理流中设置可提交、可验收的段边界。
              </p>
              <Figure id="figure-1" number="图一" kind="seam">
                上一行是不可观测的整体；下一行把它变成五个可观测的局部。<b>切点即提交点：每段结束立即执行工具、立即判分，把分数带进下一段。</b>
              </Figure>
              <p>
                这并不等价于原生持续推理。真正的一体化实现需要模型在生成过程中直接调用工具，并把结果接回同一条推理流，这要求 token 级拦截与注入。当前 OpenAI 兼容接口没有提供这一契约：<code>previous_response_id</code> 在所有测试上游均返回 400，使用 <code>unshare -n</code> 做网络隔离则返回 EPERM。
              </p>
              <p>
                因此，SEAM 选择了一条工程折中：模型在推理中写入哨兵，立即停止生成；外部执行器运行工具，再把结构化结果回灌到下一段。<strong>它用段边界模拟 token 边界。</strong>代价是拿不到思考层内部的控制权，收益是获得动作层的可验证纪律。
              </p>
            </section>

            <section id="product">
              <h2><span>03</span>机制：三个乘性因子</h2>
              <Figure id="figure-2" number="图二" kind="product">
                横轴是轮数，纵轴是反馈质量，面积就是乘积。<b>同一个模型、同一套工具，只有切法不同，面积能差一个量级。</b>
              </Figure>
              <p>工程层能动手的只有后两项：</p>
              <ul className="mnemosyne-list">
                <li><strong>轮数</strong>：切出多少段，以及撞顶时能不能续、静默时会不会被误判成失败。</li>
                <li><strong>反馈质量</strong>：每段结束是否真的跑了一次独立判分，拿到一个 0 到 1 的连续分。</li>
              </ul>
              <p>
                第二项更关键。原生 ReAct 由模型自行宣告完成，<strong>判分权在模型手里</strong>。SEAM 将判分权移出模型，交给模型不可见、也不可修改的独立判分器。
              </p>
            </section>

            <section id="loop">
              <h2><span>04</span>一段如何执行</h2>
              <Figure id="figure-6" number="图六" kind="loop">
                每段只接受一个动作。执行完立刻判分，分数决定下一段带什么简报出发。
              </Figure>
              <p>三个状态机制共同避免空转，且都来自真实失败：</p>
              <p>
                <strong>静默豁免。</strong>模型只思考、尚未输出动作时不扣段数，也不记为失败，只收到一次轻量提示。段数统计动作，不统计请求。
              </p>
              <p>
                <strong>独白识别。</strong>如果第一动作前的输出超过阈值且没有工具调用，状态机会判定模型需要先完成本轮思考，暂停重建简报并容忍静默。这是<strong>段级状态机</strong>，不是运行前分类；后者已经验证失败，详见第 07 节。
              </p>
              <p>
                <strong>回滚。</strong>信号连续多段不动，退回最优快照，防止一路下滑。
              </p>
            </section>

            <section id="hmmt">
              <h2><span>05</span>证据一：HMMT 暴露切段代价</h2>
              <p>
                第一组实验使用 HMMT November 2026。这场竞赛于 2026-11-07 举行，晚于 DeepSeek Flash 的发布日 2026-10-17，因此参与测试的模型不可能见过题集。六道题使用相同任务和预算，唯一变量是执行模式。
              </p>
              <p>首轮结果看起来非常有利：节省 45% token、速度提升 74%。重复三次后，结论发生变化。</p>
              <Figure id="figure-3" number="图三" kind="hmmt">
                中位数几乎重合（54,754 对 55,463），而 SEAM 的四分位距是原生的 3.4 倍。<b>同一配置两次跑能差 2.8 倍 token——单跑不能用来比成本。</b>
              </Figure>
              <p>
                唯一稳定的差异是段数从 10 降到 5。原因与任务形态有关：HMMT 需要读题后连续计算，<strong>没有给工具动作留下自然位置</strong>。切段会打断连续思路，还要求每段重新加载简报，因此主要增加负担。
              </p>
              <p>GLM 的表现更极端：第 2 段消耗 33,078 token、耗时 734 秒，实际上没有形成有效分段。</p>
            </section>

            <section id="sched">
              <h2><span>06</span>证据二：调度任务验证反馈价值</h2>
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
                原生臂的两次失败都具有相同形态：运行 12 段、消耗超过 100k token，写好 Solver 后<strong>只验证一次</strong>便声明完成，最终未达到门槛。模型可以连续修改多次，却没有在每次修改后获得独立信号。
              </p>
              <p>
                SEAM 每次改完都自动验一次。<strong>每段都拿到一个分数</strong>——这就是乘性公式里的第三项。前两项两臂完全相同，唯一被改变的是反馈信号的质量。
              </p>
              <p>
                一个反直觉的结果是：SEAM 的 token 范围更宽（37k–176k），因为系统会持续搜索直到过线；原生则集中在 100–120k，以更稳定的成本接受成功或失败。<strong>更高的方差，是不提前放弃的代价。</strong>
              </p>
            </section>

            <section id="void">
              <h2><span>07</span>评测纪律：作废与证伪</h2>
              <p>这一节比结果本身更重要。三次问题如果不修复，后续数字都不成立。</p>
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
                三次失败指向同一条规则：<strong>判分器路径必须固定在沙箱内，关键常量不能与模型处于同一个可读文件系统。</strong>否则测到的是模型寻找答案的速度，而不是解决问题的能力。
              </p>
              <p>
                还有一个被主动证伪的设计：<strong>运行前静态分类</strong>。探针测量第一动作前的 token 消耗，在通用任务上得到 DeepSeek 37、GLM 23，并将两者都判为 explorer。但 GLM 在正式运行中第 1 段耗时 931 秒、第 2 段消耗 33k token。<strong>独白取决于当下的执行状态，而不是固定的模型标签。</strong><code>--mode auto</code> 已被标记为已知失败项。
              </p>
            </section>

            <section id="cross">
              <h2><span>08</span>解释：任务形态比模型家族更重要</h2>
              <p>
                我们最初假设存在稳定的“模型分层”：DeepSeek 属于动作层，GLM 属于思考层，因此只有前者适合 SEAM。
              </p>
              <Figure id="figure-5" number="图五" kind="cross">
                同一个 GLM，在 HMMT 上慢 58%，在调度上快 79%。<b>决定形态的是任务，不是模型。</b>
              </Figure>
              <p>
                更准确的解释是“模型 × 任务形态”：知识型任务把模型推向连续思考，优化型任务则把它拉回动作与验证循环。
              </p>
              <p>
                在 HMMT 上，GLM 第 2 段一口气 33k token；在调度上，它 12 段、每段一个动作，形态和 DeepSeek 几乎一样。
              </p>
              <p>
                “GLM 天生独白”的解释因此不再成立：<strong>真正原因不是模型属性，而是 HMMT 一类任务没有给动作留下自然位置。</strong>
              </p>
            </section>

            <section id="boundaries">
              <h2><span>09</span>适用边界</h2>
              <p>结果必须与以下四个限制一起阅读。</p>
              <p>
                <strong>样本量小。</strong>DeepSeek 13 跑、GLM 6 跑。方向一致，但不足以给出置信区间。要做统计结论，每臂至少 10 跑。
              </p>
              <p>
                <strong>只测了一类优化任务。</strong>调度问题有明确下界和连续分数。换到只有通过/不通过的任务，第三项「反馈信号质量」会大幅退化，结论可能不成立。
              </p>
              <p>
                <strong>门槛是人为设的。</strong>5,600 来自「agent 跑到 5,478，所以抬到 5,600」。它不可复现为上界，只能当经验阈值。
              </p>
              <p><strong>成本尚未计入。</strong>全部实验按 price=0 计算，token 数可以比较，但金额不可比较。</p>
              <p>
                需要明确的是：<strong>SEAM 不会提高模型的能力上限。</strong>它只是在有限时间内减少无效路径。任何认为它能普遍提升模型智能的推断，都会在 HMMT 这类任务上被证伪。
              </p>
              <p>
                判断一个任务值不值得上 SEAM，只需要问三个问题：验证能不能在秒级完成？失败一次能不能立刻知道？门槛是不是接近最优？三个都是「是」，才可能有收益。
              </p>
            </section>

            <section id="name">
              <h2><span>10</span>为什么叫 Ariadne</h2>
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
