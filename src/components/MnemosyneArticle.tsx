import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import { MnemosyneFigure } from "./ArticleFigures";
import { MnemosyneEnglishBody } from "./ArticleEnglishBodies";
import NoiseCover from "./NoiseCover";

const sections = {
  zh: [
    ["origin", "我们最初想错了一件事"],
    ["unit", "记忆的单位不是会话，是段落"],
    ["protocol", "主导变量是作答协议"],
    ["retraction", "我们作废过自己的一个结论"],
    ["architecture", "Mnemosyne-2026"],
    ["numbers", "数字"],
    ["boundaries", "边界"],
    ["name", "名字"],
  ],
  en: [
    ["origin", "The first assumption"],
    ["unit", "Paragraphs, not sessions"],
    ["protocol", "Answer protocol"],
    ["retraction", "A retracted conclusion"],
    ["architecture", "Mnemosyne-2026"],
    ["numbers", "Numbers"],
    ["boundaries", "Boundaries"],
    ["name", "The name"],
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
  kind: "unit" | "effects" | "noise" | "architecture" | "cost";
  children: React.ReactNode;
}) {
  return (
    <figure id={id}>
      <MnemosyneFigure kind={kind} />
      <figcaption><b>{number}</b>{children}</figcaption>
    </figure>
  );
}

export default function MnemosyneArticle() {
  const { locale } = useI18n();
  const english = locale === "en";
  return (
    <main id="main" className="mnemosyne-page">
      <article className="mnemosyne-article">
        <header className="container mnemosyne-hero">
          <p>{locale === "zh" ? "2026年12月 · 研究" : "December 2026 · Research"}</p>
          <h1>{locale === "zh" ? "隆重介绍 Mnemosyne 技术" : "Introducing Mnemosyne"}</h1>
          <p>{english ? "OxygenAI Lab · Mnemosyne-2026 (formerly StreamingMemo)" : "OxygenAI Lab · Mnemosyne-2026（原 StreamingMemo）"}</p>
          <NoiseCover
            className="mnemosyne-hero-cover"
            title="Introducing Mnemosyne"
            label="Mnemosyne"
            category="research"
          />
        </header>

        <div className="container mnemosyne-layout">
          <aside className="mnemosyne-toc" aria-label={english ? "Table of contents" : "文章目录"}>
            <p>{english ? "Contents" : "文章目录"}</p>
            {sections[locale].map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </aside>

          <div className="mnemosyne-body">
            {english ? <MnemosyneEnglishBody /> : (
              <>
            <p>
              一个记忆系统的成败，很少取决于它能装下多少。我们在 500 道题上反复验证了这件事：让模型看到更多历史，几乎没有让它答得更好。真正改变结果的，是我们决定让它看到哪一段，以及它在证据不足时被允许说什么。
            </p>

            <section id="origin">
              <h2><span>01</span>我们最初想错了一件事</h2>
              <p>
                原型叫 StreamingMemo，出发点很朴素：上下文窗口有限，那就把长对话压成语义页——每几段会话一页，带标题、摘要和关键词，检索时只取页面。听上去既省词元，又像人记事的方式。
              </p>
              <p>
                结果很难看。把上下文压到 1,775 词元，正确率 0.488。同样的题目，按词面检索取回 25,000 词元的原始会话，0.750。我们把压缩态按需还原成原文，花到 38,000 词元，也只到 0.690——比不压缩更贵，还更差。
              </p>
              <p>
                这不是一次需要调参的失败。结论是：在问答这件事上，压缩是一种有损表示，而且损失无法用“按需还原”挽回到有竞争力的水平。我们保留了这个模块，但不再让它负责回答——它现在只负责存储。
              </p>
            </section>

            <section id="unit">
              <h2><span>02</span>记忆的单位不是会话，是段落</h2>
              <p>
                第二个发现来自一次“召回不低但答不对”的检索。会话级 TF-IDF 在 500 题上的证据召回是 0.863，正确率只有 0.732。把同样的语料切成 800 字符的段落，用段落最高分代表整个会话，召回升到 0.940，正确率 0.790——同批配对，<strong>+5.8 个百分点</strong>，McNemar p=9.1×10⁻⁴。
              </p>
              <p>
                原因不神秘。一个会话两三千词元，答案往往只有一句话。给整个会话打分，等于把信号和它周围的噪声一起平均；平均之后，正确的那一段就不再突出。增益几乎全部落在多会话题上（<strong>+15.0pp</strong>）——这类题需要把分散在不同会话里的几段事实拼起来，会话级检索最容易在这里把关键段落稀释掉。
              </p>
              <Figure id="figure-1" number="图一" kind="unit">
                两条检索路径在同一份历史上取回几乎同样多的词元：上行取回 2 个完整会话，下行取回 10 个段落。<b>上行带着答案，也带着把答案稀释掉的全部上下文。</b>图为机制示意，数字取自 500 题同批配对结果。
              </Figure>
            </section>

            <section id="protocol">
              <h2><span>03</span>主导变量是作答协议</h2>
              <p>
                第三个发现更像一次事故。我们做有效性对照：只给模型证据会话，证据一定在上下文里。在 DeepSeek 上，仍有 <strong>37.8%</strong> 的题被拒答或对冲。
              </p>
              <p>也就是说，检索已经把答案递到手里，模型还是说“历史里没有”。</p>
              <p>
                换一句作答指令：如果历史中有任何细节支持答案，必须作答；只有当问题涉及历史从未提及的事情时才说不知道。拒答率从 37.8% 降到 4.4%，正确率从 0.562 升到 0.780。同一个模型，同一份上下文，只改了这一段话。
              </p>
              <p>
                但这不是通用的“提示词变强”。在 Hy3 上是 +5.4pp（17.4%→1.4%），在 glm-5.3-flash 上只有 +0.4pp（11.8%→3.0%）。三个骨干呈单调的剂量—反应关系：<strong>效应大小，约等于默认提示下“证据在上下文里却仍然拒答”的比例。</strong>
              </p>
              <p>
                所以更准确的说法是：检索决定模型能不能看到证据，协议决定它看到之后敢不敢用。前者是系统问题，后者是行为问题，两者不能互相替代——这也是我们最终把“有支持就作答、从未提及才弃答”写成固定协议的原因。
              </p>
              <Figure id="figure-2" number="图二" kind="effects">
                左：证据不变，只换作答协议，三个骨干的增益依次为 +21.8、+5.4、+0.4 个百分点。右：协议不变，只换检索表示，三个骨干的落差精确地都是 5.8pp。<b>左图说明协议效应是骨干特定的；右图说明表示差距是系统性的。</b>左图数值为 oracle 上下文下的默认对必须作答，右图为 balanced 协议下的 oracle 对段落 top-10。
              </Figure>
            </section>

            <section id="retraction">
              <h2><span>04</span>我们作废过自己的一个结论</h2>
              <p>
                有一版实验里，我们按题型追加了定向提示，120 题上提升 6 到 9 个百分点，看起来很好。复现时它消失了。
              </p>
              <p>
                更糟的是，我们顺手测了噪声：同一配置、同一批题、跨批次重跑，极差 <strong>3.6 到 6.0 个百分点</strong>。这意味着任何小于 6pp 的差异都不能解读——包括我们自己刚刚写进报告的那个。
              </p>
              <p>
                从那以后，我们只接受两种证据：同批次的配对检验（McNemar），和远超噪声门槛的效应。按这个标准，站得住的只剩两个——作答协议的 +16.9 / +18.1 / +25.3pp（三组独立重复，最小值是门槛的 2.8 倍），以及“检索预算饱和”这个负结果：top-10 加到 top-20，词元翻倍，正确率 0.790→0.786，p=0.89。
              </p>
              <Figure id="figure-3" number="图三" kind="noise">
                横轴是效应量。灰带是同配置跨批次重跑的实测波动；虚线是 6pp 门槛。<b>段落检索的 +5.8pp 正好压在门槛上</b>——它能成立，靠的是同批 500 题的配对检验，而不是跨批比较。三个红点是作答协议在三次独立重复中的增益，全部越过门槛两倍以上。
              </Figure>
            </section>

            <section id="architecture">
              <h2><span>05</span>Mnemosyne-2026</h2>
              <p>现在的系统叫 Mnemosyne-2026，由三段组成。</p>
              <p>
                <strong>写入。</strong>会话进来后切成 800 字符的段落，建双索引：BM25 走词面，向量走语义。内容哈希去重、upsert、软删除。写入即可见，也可以按小批合并，取决于你要延迟还是吞吐。
              </p>
              <p>
                <strong>存储。</strong>三层。L1 是最近若干会话的原文，精确、贵。L2 是语义页与摘要，压缩态，可按需还原。L3 是原始归档加向量索引，冷、便宜。三者之间按时间衰减与访问频率迁移，迁移日志可审计。
              </p>
              <p>
                <strong>读取。</strong>先按 as-of 时间过滤——只允许看到提问时刻之前的记忆——再做 BM25 与向量的 RRF 融合，段落级重排，最后按预算组装上下文，默认 10 个会话、约 27,500 词元。答案由固定协议产出：有支持就作答，从未提及才弃答。
              </p>
              <p>
                流式路径与离线路径在 500 题上逐题等价（TF-IDF 路径 500/500）；语义路径完成探针级集成，活跃索引 19.7% 时，金标覆盖 1.000。
              </p>
              <Figure id="figure-4" number="图四" kind="architecture">
                写入只走一次，存储按冷热分层，读取把三层当成一个索引来用。<b>压缩的位置从“回答”挪到了“存储”</b>——这是我们从负结果里得到的唯一正确的用法。图为结构示意，词元数为默认预算。
              </Figure>
            </section>

            <section id="numbers">
              <h2><span>06</span>数字</h2>
              <p>所有可部署配置都用同一份作答协议、同一批 500 题、同一天跑完。跨批次的绝对数字不可比，所以下表只给同批对照。</p>
              <div className="mnemosyne-table-wrap">
                <table>
                  <thead><tr><th>配置</th><th>客观正确率</th><th>LLM 判分</th><th>上下文词元</th></tr></thead>
                  <tbody>
                    <tr><td>glm-5.3-flash · balanced · 段落 top-10（可部署）</td><td><strong>0.806</strong></td><td>0.886</td><td>27,531</td></tr>
                    <tr><td>glm · oracle（检索上界，非可部署）</td><td>0.864</td><td>0.946</td><td>5,956</td></tr>
                    <tr><td>DeepSeek-v4.1-flash · 同配置</td><td>0.790</td><td>0.852</td><td>27,531</td></tr>
                    <tr><td>Hy3 · 同配置</td><td>0.776</td><td>0.812</td><td>27,756</td></tr>
                    <tr><td>LongMemEval-M（约 475 会话/例）· 两阶段</td><td>0.728</td><td>0.764</td><td>25,954</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mnemosyne-note">
                LLM 判分为各骨干自判，与榜首榜单的 GPT-4o 跨模型判分不完全可比；客观列是跨骨干一致的口径。M 规模上，同配置相对 TF-IDF：客观 +6.2pp，LLM +4.0pp（p=0.0225）。
              </p>
              <Figure id="figure-5" number="图五" kind="cost">
                横轴是成本，纵轴是正确率。<b>把预算从 27k 加到 53k，点只向右移动，不向上移动。</b>oracle（左边两颗）用最少的词元拿到最高的分数，因为它不需要检索——它是上界，不是产品。图为两批同协议实验的合并示意，橙色为 DeepSeek 批次，青色为 glm 批次。
              </Figure>
            </section>

            <section id="boundaries">
              <h2><span>07</span>边界</h2>
              <p>四件事必须一起说，否则上面的数字会被误读。</p>
              <p>
                <strong>oracle 不是产品。</strong>可部署 0.806，上界 0.864，中间 5.8pp 是“段落表示”与“完整证据会话”之间的系统性差距，换三个骨干都精确地是 5.8pp——它不会因为换模型而消失，只能靠更好的检索表示去逼近。
              </p>
              <p>
                <strong>判分器是被测系统的一部分。</strong>同一份提交，自判 0.946、跨判 0.938、官方协议 GPT 类判分 0.944，相差不超过 0.8pp。数字对判分稳健，但口径不同，跨系统引用要注明判分模型。
              </p>
              <p><strong>只有一个数据家族。</strong>LongMemEval-S 与 M：500 题，S 每例 39–61 个会话，M 每例约 475 个。别的领域没测，多模态历史没测。</p>
              <p><strong>绝对数字带批次。</strong>同一配置跨批次能差 3.6–6.0pp。引用时请带日期，并且只相信同批对照。</p>
            </section>

            <section id="name">
              <h2><span>08</span>名字</h2>
              <p>
                谟涅摩叙涅（Mnemosyne）是乌拉诺斯与盖亚的女儿，九位缪斯的母亲。在赫西俄德的谱系里，记忆不是一门技艺，而是所有技艺得以发生的前提。
              </p>
              <p>StreamingMemo 描述的是实现方式；Mnemosyne-2026 描述的是它想成为的东西。</p>
              <blockquote>不是把所有东西都记住，而是记得住该记得的，并且在该说不知道的时候，说不知道。</blockquote>
            </section>

            <footer>
              Mnemosyne-2026 · 原 StreamingMemo。数据来自 LongMemEval-S（500 题）与 LongMemEval-M（500 题，约 475 会话/例），三个骨干、多次全量复跑。图中分数为客观匹配口径，LLM 判分另列。本文为技术介绍，不构成基准榜单声明；与已发表系统的同协议对比尚未完成。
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
                ["Introducing Ariadne", "Research · 14 Dec 2026", "/index/introducing-ariadne/", "Ariadne"],
                ["Thanatos enters experimentation", "Research · 13 Dec 2026", "/index/thanatos-prometheus/", "Thanatos"],
                ["Prima Beta 8 release notes", "Product · 14 Dec 2026", "/news/prima-beta-8/", "Beta 8"],
              ]
            : [
                ["隆重介绍 Ariadne 技术", "研究 · 2026年12月14日", "/index/introducing-ariadne/", "Ariadne"],
                ["Thanatos 已投入实验", "研究 · 2026年12月13日", "/index/thanatos-prometheus/", "Thanatos"],
                ["Prima Beta 8 版本更新公告", "产品 · 2026年12月14日", "/news/prima-beta-8/", "Beta 8"],
              ]).map(([title, meta, href, label]) => (
            <a href={href} key={title}>
              <NoiseCover title={title} label={label} category={label === "Beta 8" ? "product" : "research"} />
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
