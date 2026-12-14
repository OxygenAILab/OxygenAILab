import { useI18n } from "../i18n";

type AriadneFigureKind = "seam" | "product" | "loop" | "hmmt" | "sched" | "cross";
type MnemosyneFigureKind = "unit" | "effects" | "noise" | "architecture" | "cost";

function FigureSvg({
  label,
  viewBox,
  children,
}: {
  label: string;
  viewBox: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      className="article-figure-svg"
      viewBox={viewBox}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{label}</title>
      {children}
    </svg>
  );
}

function AriadneSeam({ english }: { english: boolean }) {
  const segments = [0.12, 0.31, 0.44, 0.71, 1];
  return (
    <FigureSvg
      label={
        english
          ? "A long reasoning run is divided into five measurable segments."
          : "一条长推理被缝成五段，每段都有可验收的分数。"
      }
      viewBox="0 0 1000 330"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 1 · Seam" : "图一 · 缝"}
      </text>
      <text className="figure-ink" x="76" y="86">
        {english ? "One long reasoning run" : "一次长推理"}
      </text>
      <text className="figure-muted" x="924" y="86" textAnchor="end">
        {english ? "not submittable · not inspectable · not reversible" : "不可提交 · 不可验收 · 不可回滚"}
      </text>
      <line className="figure-stroke-ink" x1="76" y1="108" x2="924" y2="108" />
      <line className="figure-stroke-faint figure-dash-vertical" x1="42" y1="108" x2="42" y2="218" />
      <text className="figure-muted" x="30" y="112" textAnchor="end">
        {english ? "whole" : "整体"}
      </text>

      <text className="figure-ink" x="76" y="154">
        {english ? "SEAM · five segments" : "SEAM 五段"}
      </text>
      <text className="figure-muted" x="924" y="154" textAnchor="end">
        signal
      </text>
      {segments.map((score, index) => {
        const x = 76 + index * 170;
        const width = index === segments.length - 1 ? 164 : 154;
        return (
          <g key={score}>
            <text className="figure-faint figure-number" x={x + width / 2} y="178" textAnchor="middle">
              {index + 1}
            </text>
            <line
              className={index === segments.length - 1 ? "figure-stroke-accent figure-stroke-strong" : "figure-stroke-teal figure-stroke-strong"}
              x1={x}
              y1="214"
              x2={x + width}
              y2="214"
            />
            <line className="figure-stroke-ink" x1={x} y1="196" x2={x} y2="232" />
            <text
              className={index === segments.length - 1 ? "figure-accent" : "figure-muted"}
              x={x + 4}
              y="256"
              textAnchor="middle"
            >
              {score.toFixed(2)}
            </text>
          </g>
        );
      })}
      <text className="figure-muted" x="30" y="218" textAnchor="end">
        {english ? "segments" : "分段"}
      </text>
      <line className="figure-stroke-faint" x1="76" y1="282" x2="924" y2="282" />
      <text className="figure-ink" x="76" y="314">
        {english ? "The cut point is the submit point." : "切点即提交点。"}
      </text>
      <text className="figure-muted" x="924" y="314" textAnchor="end">
        {english ? "execute · score · carry forward" : "执行工具 · 独立判分 · 带入下一段"}
      </text>
    </FigureSvg>
  );
}

function AriadneProduct({ english }: { english: boolean }) {
  return (
    <FigureSvg
      label={
        english
          ? "A chart showing that feedback quality and the number of rounds multiply into useful work."
          : "反馈质量与轮数相乘，决定持续推理的有效面积。"
      }
      viewBox="0 0 1000 420"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 2 · Productive area" : "图二 · 乘积即面积"}
      </text>
      <text className="figure-muted" x="150" y="52">
        {english ? "feedback quality ↑" : "反馈质量 ↑"}
      </text>
      <text className="figure-muted" x="916" y="376" textAnchor="end">
        {english ? "rounds →" : "轮数 →"}
      </text>
      <line className="figure-stroke-faint" x1="150" y1="350" x2="900" y2="350" />
      <line className="figure-stroke-faint" x1="150" y1="350" x2="150" y2="70" />

      <rect className="figure-fill-muted-soft figure-stroke-muted" x="174" y="224" width="130" height="126" rx="3" />
      <text className="figure-ink" x="239" y="278" textAnchor="middle">
        HMMT
      </text>
      <text className="figure-muted" x="239" y="304" textAnchor="middle">
        {english ? "no room for actions" : "无动作可切"}
      </text>
      <text className="figure-muted" x="239" y="202" textAnchor="middle">
        {english ? "small area" : "面积小"}
      </text>

      <rect className="figure-fill-accent" x="360" y="154" width="500" height="196" rx="3" />
      <text className="figure-white" x="610" y="230" textAnchor="middle">
        sched
      </text>
      <text className="figure-white-soft" x="610" y="260" textAnchor="middle">
        {english ? "one action and one score per segment" : "每段一动作、每段一分数"}
      </text>
      <text className="figure-white" x="610" y="320" textAnchor="middle">
        {english ? "large area" : "面积大"}
      </text>
      <text className="figure-muted" x="610" y="126" textAnchor="middle">
        {english ? "same model · same tools · different cut" : "同一模型、同一工具集，只有切法不同"}
      </text>
      <text className="figure-muted" x="150" y="400">
        {english
          ? "The factors multiply. If feedback quality is zero, more rounds add nothing."
          : "三项相乘，不是相加。反馈质量为零时，增加轮数不会产生收益。"}
      </text>
    </FigureSvg>
  );
}

function AriadneLoop({ english }: { english: boolean }) {
  const nodes = english
    ? ["Think", "Write sentinel", "Stop", "Run tool", "Score", "Rebuild brief"]
    : ["思考", "写哨兵", "立即停", "执行工具", "独立判分", "重建简报"];
  return (
    <FigureSvg
      label={
        english
          ? "A six-step loop for one segment and its rollback path."
          : "一段推理的六步闭环与回滚路径。"
      }
      viewBox="0 0 1000 330"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 6 · One segment" : "图六 · 一段循环"}
      </text>
      {nodes.map((node, index) => {
        const x = 70 + index * 166;
        const highlight = index === 4;
        return (
          <g key={node}>
            <rect
              className={highlight ? "figure-fill-accent-soft figure-stroke-accent" : "figure-fill-paper figure-stroke-faint"}
              x={x}
              y="120"
              width="138"
              height="72"
              rx="7"
            />
            <text className={highlight ? "figure-accent" : "figure-ink"} x={x + 69} y="162" textAnchor="middle">
              {node}
            </text>
            {index < nodes.length - 1 ? (
              <g>
                <line className="figure-stroke-muted" x1={x + 142} y1="156" x2={x + 158} y2="156" />
                <path className="figure-fill-muted" d={`M${x + 158} 151 l10 5 -10 5z`} />
              </g>
            ) : null}
          </g>
        );
      })}
      <path className="figure-stroke-teal" d="M908 192 V250 H139 V192" fill="none" />
      <path className="figure-fill-teal" d="M134 202 l5 -10 5 10z" />
      <text className="figure-teal" x="524" y="274" textAnchor="middle">
        {english ? "carry the score into the next segment" : "带着分数进入下一段"}
      </text>
      <path className="figure-stroke-accent figure-dash" d="M802 120 V68 H139 V120" fill="none" />
      <path className="figure-fill-accent" d="M134 110 l5 10 5 -10z" />
      <text className="figure-accent" x="470" y="52" textAnchor="middle">
        {english ? "signal stalls repeatedly → restore the best checkpoint" : "连续多段信号不动 → 退回最优锚点"}
      </text>
      <text className="figure-muted" x="70" y="312">
        {english
          ? "Silence is not a failed segment. A long monologue switches the segment state instead of its model label."
          : "静默不等于失败；独白被识别为段级状态，而不是模型标签。"}
      </text>
    </FigureSvg>
  );
}

function AriadneHmmt({ english }: { english: boolean }) {
  const x0 = 200;
  const x1 = 910;
  const max = 115000;
  const px = (value: number) => x0 + (value / max) * (x1 - x0);
  const rows = [
    { label: english ? "native" : "原生", med: 54754, iqr: 29853, y: 130, accent: false },
    { label: "SEAM", med: 55463, iqr: 100265, y: 230, accent: true },
  ];
  return (
    <FigureSvg
      label={
        english
          ? "HMMT token medians nearly overlap while SEAM has a much wider interquartile range."
          : "HMMT 上两臂 token 中位数接近，但 SEAM 的四分位距明显更宽。"
      }
      viewBox="0 0 1000 330"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 3 · HMMT" : "图三 · HMMT"}
      </text>
      <text className="figure-muted" x={x0} y="70">
        {english ? "tokens · median and IQR" : "tokens · 中位数与四分位距"}
      </text>
      <line className="figure-stroke-faint" x1={x0} y1="90" x2={x0} y2="270" />
      {rows.map((row) => {
        const lo = Math.max(0, row.med - row.iqr / 2);
        const hi = row.med + row.iqr / 2;
        return (
          <g key={row.label}>
            <text className="figure-ink" x="176" y={row.y + 5} textAnchor="end">
              {row.label}
            </text>
            <line
              className={row.accent ? "figure-stroke-accent figure-stroke-soft" : "figure-stroke-muted figure-stroke-soft"}
              x1={px(lo)}
              y1={row.y}
              x2={px(hi)}
              y2={row.y}
            />
            <line className={row.accent ? "figure-stroke-accent" : "figure-stroke-muted"} x1={px(lo)} y1={row.y - 13} x2={px(lo)} y2={row.y + 13} />
            <line className={row.accent ? "figure-stroke-accent" : "figure-stroke-muted"} x1={px(hi)} y1={row.y - 13} x2={px(hi)} y2={row.y + 13} />
            <circle className={row.accent ? "figure-fill-accent" : "figure-fill-muted"} cx={px(row.med)} cy={row.y} r="7" />
            <text className={row.accent ? "figure-accent" : "figure-ink"} x={px(row.med)} y={row.y - 24} textAnchor="middle">
              {row.med.toLocaleString("en-US")}
            </text>
            <text className="figure-muted" x={Math.min(px(hi) + 18, 938)} y={row.y + 5}>
              IQR {row.iqr.toLocaleString("en-US")}
            </text>
          </g>
        );
      })}
      <text className="figure-ink" x="200" y="304">
        {english
          ? "A single run suggested a 45% saving. Three repeats erased it."
          : "单跑看似节省 45%；三次重复后，这个结论消失。"}
      </text>
    </FigureSvg>
  );
}

function AriadneSched({ english }: { english: boolean }) {
  const rows = [
    { label: english ? "naive LPT" : "朴素 LPT", value: 9399, signal: "0.00", strong: false },
    { label: english ? "family grouping" : "按族分组", value: 7772, signal: "0.42", strong: false },
    { label: english ? "reference annealing" : "参考解退火", value: 6433, signal: "1.00", strong: false },
    { label: english ? "threshold" : "门槛 ref", value: 5600, signal: "1.00", strong: true },
    { label: english ? "SEAM best" : "SEAM 实测最好", value: 5478, signal: "1.00", strong: true },
    { label: english ? "load lower bound" : "纯负载下界", value: 5434, signal: english ? "unreachable" : "不可达", strong: false },
  ];
  const min = 5300;
  const max = 9600;
  return (
    <FigureSvg
      label={
        english
          ? "A ladder showing makespan from 9,399 down to the load lower bound at 5,434."
          : "调度 makespan 从 9,399 到 5,434 的阶梯图。"
      }
      viewBox="0 0 1000 410"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 4 · Scheduling ladder" : "图四 · 调度标尺"}
      </text>
      <text className="figure-muted" x="300" y="66">
        makespan · {english ? "lower is better" : "越小越好"}
      </text>
      <line className="figure-stroke-faint" x1="300" y1="82" x2="300" y2="330" />
      {rows.map((row, index) => {
        const y = 100 + index * 42;
        const width = ((row.value - min) / (max - min)) * 460;
        return (
          <g key={row.label}>
            <text className={row.strong ? "figure-ink" : "figure-muted"} x="278" y={y + 5} textAnchor="end">
              {row.label}
            </text>
            <line
              className={row.strong ? "figure-stroke-accent figure-stroke-ladder" : "figure-stroke-muted figure-stroke-ladder"}
              x1="300"
              y1={y}
              x2={300 + Math.max(width, 8)}
              y2={y}
            />
            <text className={row.strong ? "figure-accent figure-strong" : "figure-muted"} x={320 + Math.max(width, 8)} y={y + 5}>
              {row.value.toLocaleString("en-US")}
            </text>
            <text className={row.strong ? "figure-accent" : "figure-muted"} x="930" y={y + 5} textAnchor="end">
              {row.signal}
            </text>
          </g>
        );
      })}
      <text className="figure-ink" x="300" y="384">
        {english
          ? "The 5,600 threshold makes a real search necessary."
          : "5,600 的门槛把一次成型的直觉解挡在满分之外。"}
      </text>
    </FigureSvg>
  );
}

function AriadneCross({ english }: { english: boolean }) {
  const rows = [
    { label: "HMMT · DeepSeek", value: 0.99, y: 100, tone: "muted" },
    { label: "HMMT · GLM", value: 1.58, y: 160, tone: "accent" },
    { label: "sched · DeepSeek", value: 0.47, y: 230, tone: "teal" },
    { label: "sched · GLM", value: 0.21, y: 290, tone: "teal" },
  ];
  const x0 = 330;
  const x1 = 920;
  const lo = 0.15;
  const hi = 1.7;
  const px = (value: number) => x0 + ((value - lo) / (hi - lo)) * (x1 - x0);
  return (
    <FigureSvg
      label={
        english
          ? "Wall-clock ratios show that task type, not model family, determines whether SEAM is faster."
          : "墙钟比值表明决定 SEAM 收益的是任务类型，而不是模型家族。"
      }
      viewBox="0 0 1000 350"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 5 · Task, not model" : "图五 · 任务决定形态"}
      </text>
      <text className="figure-muted" x={x0} y="62">
        {english ? "wall-clock ratio · SEAM ÷ native" : "墙钟比值 · SEAM ÷ 原生"}
      </text>
      <line className="figure-stroke-faint figure-dash" x1={px(1)} y1="72" x2={px(1)} y2="316" />
      <text className="figure-muted" x={px(1)} y="330" textAnchor="middle">
        1.00
      </text>
      {rows.map((row) => (
        <g key={row.label}>
          <text className="figure-ink" x="306" y={row.y + 5} textAnchor="end">
            {row.label}
          </text>
          <line
            className={
              row.tone === "accent"
                ? "figure-stroke-accent figure-stroke-ratio"
                : row.tone === "teal"
                  ? "figure-stroke-teal figure-stroke-ratio"
                  : "figure-stroke-muted figure-stroke-ratio"
            }
            x1={x0}
            y1={row.y}
            x2={px(row.value)}
            y2={row.y}
          />
          <text
            className={row.tone === "accent" ? "figure-accent figure-strong" : row.tone === "teal" ? "figure-teal figure-strong" : "figure-muted figure-strong"}
            x={px(row.value) + 14}
            y={row.y + 5}
          >
            {row.value.toFixed(2)}
          </text>
        </g>
      ))}
      <text className="figure-muted" x={x0} y="338">
        {english ? "← faster" : "← 更快"}
      </text>
      <text className="figure-muted" x={x1} y="338" textAnchor="end">
        {english ? "slower →" : "更慢 →"}
      </text>
    </FigureSvg>
  );
}

export function AriadneFigure({ kind }: { kind: AriadneFigureKind }) {
  const { locale } = useI18n();
  const english = locale === "en";
  if (kind === "seam") return <AriadneSeam english={english} />;
  if (kind === "product") return <AriadneProduct english={english} />;
  if (kind === "loop") return <AriadneLoop english={english} />;
  if (kind === "hmmt") return <AriadneHmmt english={english} />;
  if (kind === "sched") return <AriadneSched english={english} />;
  return <AriadneCross english={english} />;
}

function MnemosyneUnit({ english }: { english: boolean }) {
  const sessionSlots = Array.from({ length: 34 }, (_, index) => index);
  const paragraphSlots = Array.from({ length: 72 }, (_, index) => index);
  const evidence = new Set([10, 11, 22]);
  const retrievedSessions = new Set([10, 22]);
  const paragraphEvidence = new Set([9, 20, 23]);
  const paragraphRetrieved = new Set([8, 9, 19, 20, 23, 33, 45, 58, 71]);
  return (
    <FigureSvg
      label={
        english
          ? "A comparison between whole-session retrieval and paragraph-level retrieval."
          : "会话级检索与段落级检索使用同一份历史的对照图。"
      }
      viewBox="0 0 1000 390"
    >
      <rect className="figure-fill-paper figure-stroke-faint" x="18" y="18" width="964" height="354" rx="20" />
      <text className="figure-muted" x="52" y="58">
        {english ? "retrieval unit · same history" : "检索单位 · 同一份历史"}
      </text>
      <text className="figure-ink" x="948" y="58" textAnchor="end">
        {english ? "query: what was the name of that store?" : "查询：她上次说的那家店叫什么？"}
      </text>
      <text className="figure-ink" x="52" y="108">
        {english ? "session" : "会话级"}
      </text>
      <text className="figure-muted" x="150" y="108">
        {english ? "whole unit" : "整段取回"}
      </text>
      <text className="figure-accent figure-strong" x="948" y="108" textAnchor="end">
        0.863 · 0.732
      </text>
      {sessionSlots.map((slot) => {
        const column = slot % 17;
        const row = slot > 16 ? 1 : 0;
        const x = 62 + column * 51;
        const y = 126 + row * 38;
        const picked = retrievedSessions.has(slot);
        return (
          <rect
            key={slot}
            className={
              evidence.has(slot)
                ? "figure-fill-accent figure-stroke-accent"
                : picked
                  ? "figure-fill-paper figure-stroke-accent"
                  : "figure-fill-muted-soft figure-stroke-transparent"
            }
            x={x}
            y={y}
            width="24"
            height="26"
            rx="3"
          />
        );
      })}
      <text className="figure-ink" x="52" y="230">
        {english ? "paragraph" : "段落级"}
      </text>
      <text className="figure-muted" x="150" y="230">
        {english ? "800 characters · score each unit" : "800 字符，按段打分"}
      </text>
      <text className="figure-accent figure-strong" x="948" y="230" textAnchor="end">
        0.940 · 0.790
      </text>
      {paragraphSlots.map((slot) => {
        const x = 62 + slot * 12;
        const picked = paragraphRetrieved.has(slot);
        const hot = paragraphEvidence.has(slot);
        return (
          <g key={slot}>
            {picked ? (
              <rect
                className="figure-fill-paper figure-stroke-accent"
                x={x - 4}
                y="250"
                width="10"
                height="75"
                rx="4"
              />
            ) : null}
            <line
              className={hot ? "figure-stroke-accent figure-stroke-paragraph" : "figure-stroke-muted-soft"}
              x1={x}
              y1="264"
              x2={x}
              y2="316"
            />
          </g>
        );
      })}
      <g transform="translate(52 350)">
        <rect className="figure-fill-muted-soft" width="13" height="13" rx="2" />
        <text className="figure-muted" x="22" y="11">
          {english ? "session / paragraph" : "会话 / 段落"}
        </text>
        <rect className="figure-fill-accent" x="160" width="13" height="13" rx="2" />
        <text className="figure-muted" x="182" y="11">
          {english ? "evidence" : "证据所在"}
        </text>
        <rect className="figure-fill-paper figure-stroke-accent" x="268" width="13" height="13" rx="2" />
        <text className="figure-muted" x="290" y="11">
          {english ? "retrieved" : "被取回"}
        </text>
      </g>
    </FigureSvg>
  );
}

function MnemosyneEffects({ english }: { english: boolean }) {
  return (
    <FigureSvg
      label={
        english
          ? "Two effect plots compare answer protocol and retrieval representation across three models."
          : "两个效应图比较作答协议与检索表示在三个模型上的增益。"
      }
      viewBox="0 0 1000 470"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 2 · Two effects, three backbones" : "图二 · 两个效应，三个骨干"}
      </text>
      {[0.55, 0.6, 0.7, 0.8, 0.9].map((value, index) => {
        const y = 110 + (0.9 - value) * 620;
        return (
          <g key={value}>
            <line className="figure-stroke-faint" x1="104" y1={y} x2="444" y2={y} />
            <text className="figure-muted" x="90" y={y + 5} textAnchor="end">
              {value.toFixed(2)}
            </text>
            {index === 0 ? null : null}
          </g>
        );
      })}
      <text className="figure-ink" x="260" y="74" textAnchor="middle">
        {english ? "switch answer protocol" : "换作答协议"}
      </text>
      <text className="figure-muted" x="138" y="432" textAnchor="middle">
        {english ? "default" : "默认"}
      </text>
      <text className="figure-muted" x="410" y="432" textAnchor="middle">
        {english ? "must answer" : "必须作答"}
      </text>
      <polyline className="figure-stroke-accent figure-stroke-chart-strong" points="138,418 410,248" fill="none" />
      <circle className="figure-fill-accent" cx="138" cy="418" r="7" />
      <circle className="figure-fill-accent" cx="410" cy="248" r="7" />
      <text className="figure-ink" x="424" y="244">
        +21.8pp · DeepSeek
      </text>
      <polyline className="figure-stroke-teal figure-stroke-chart" points="138,260 410,146" fill="none" />
      <circle className="figure-fill-teal" cx="138" cy="260" r="7" />
      <circle className="figure-fill-teal" cx="410" cy="146" r="7" />
      <text className="figure-muted" x="424" y="164">
        +5.4pp · Hy3
      </text>
      <polyline className="figure-stroke-muted figure-stroke-chart" points="138,132 410,132" fill="none" />
      <circle className="figure-fill-muted" cx="138" cy="132" r="7" />
      <circle className="figure-fill-muted" cx="410" cy="132" r="7" />
      <text className="figure-muted" x="424" y="118">
        +0.4pp · GLM
      </text>

      <text className="figure-ink" x="746" y="74" textAnchor="middle">
        {english ? "switch retrieval representation" : "换检索表示"}
      </text>
      {[0.55, 0.6, 0.7, 0.8, 0.9].map((value) => {
        const y = 110 + (0.9 - value) * 620;
        return <line key={`r-${value}`} className="figure-stroke-faint" x1="584" y1={y} x2="924" y2={y} />;
      })}
      <text className="figure-muted" x="618" y="432" textAnchor="middle">
        oracle
      </text>
      <text className="figure-muted" x="892" y="432" textAnchor="middle">
        {english ? "paragraph top-10" : "段落 top-10"}
      </text>
      <polyline className="figure-stroke-muted figure-stroke-chart" points="618,122 892,236" fill="none" />
      <circle className="figure-fill-muted" cx="618" cy="122" r="7" />
      <circle className="figure-fill-muted" cx="892" cy="236" r="7" />
      <polyline className="figure-stroke-accent figure-stroke-chart" points="618,140 892,256" fill="none" />
      <circle className="figure-fill-accent" cx="618" cy="140" r="7" />
      <circle className="figure-fill-accent" cx="892" cy="256" r="7" />
      <polyline className="figure-stroke-teal figure-stroke-chart" points="618,160 892,276" fill="none" />
      <circle className="figure-fill-teal" cx="618" cy="160" r="7" />
      <circle className="figure-fill-teal" cx="892" cy="276" r="7" />
      <text className="figure-muted" x="938" y="256">
        {english ? "all −5.8pp" : "三条都 −5.8pp"}
      </text>
      <text className="figure-muted" x="260" y="458" textAnchor="middle">
        {english ? "same evidence · protocol changes" : "同一份证据上下文 · 只改作答协议"}
      </text>
      <text className="figure-muted" x="746" y="458" textAnchor="middle">
        {english ? "same protocol · representation changes" : "同一作答协议 · 只改检索表示"}
      </text>
    </FigureSvg>
  );
}

function MnemosyneNoise({ english }: { english: boolean }) {
  const x0 = 110;
  const x1 = 920;
  const px = (value: number) => x0 + (value / 30) * (x1 - x0);
  return (
    <FigureSvg
      label={
        english
          ? "Measured cross-batch noise compared with the answer-protocol effect sizes."
          : "跨批次噪声与作答协议效应量的对比图。"
      }
      viewBox="0 0 1000 340"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 3 · Noise floor and effect size" : "图三 · 噪声地板与效应量"}
      </text>
      <rect className="figure-fill-muted-soft" x={px(3.6)} y="70" width={px(6) - px(3.6)} height="170" />
      <line className="figure-stroke-muted figure-dash" x1={px(6)} y1="62" x2={px(6)} y2="250" />
      <line className="figure-stroke-faint" x1={x0} y1="240" x2={x1} y2="240" />
      <text className="figure-muted" x={px(4.8)} y="54" textAnchor="middle">
        {english ? "noise floor 3.6–6.0pp" : "噪声地板 3.6–6.0pp"}
      </text>
      <text className="figure-muted" x={px(6) + 10} y="54">
        {english ? "6pp gate" : "6pp 门槛"}
      </text>
      {[0, 5, 10, 15, 20, 25, 30].map((tick) => (
        <g key={tick}>
          <line className="figure-stroke-faint" x1={px(tick)} y1="240" x2={px(tick)} y2="248" />
          <text className="figure-muted" x={px(tick)} y="274" textAnchor="middle">
            {tick}{tick === 30 ? "pp" : ""}
          </text>
        </g>
      ))}
      <circle className="figure-fill-muted" cx={px(0)} cy="240" r="8" />
      <text className="figure-muted" x={px(0) - 2} y="218" textAnchor="middle">
        −0.4
      </text>
      <circle className="figure-fill-gold" cx={px(5.8)} cy="184" r="10" />
      <text className="figure-ink" x={px(5.8) + 18} y="178">
        {english ? "paragraph retrieval" : "段落检索"}
      </text>
      <text className="figure-muted" x={px(5.8) + 18} y="198">
        +5.8
      </text>
      {[
        [16.9, 172],
        [18.1, 108],
        [25.3, 142],
      ].map(([value, y]) => (
        <g key={value}>
          <circle className="figure-fill-accent" cx={px(value)} cy={y} r="10" />
          <text className="figure-accent" x={px(value)} y={y - 18} textAnchor="middle">
            +{value}
          </text>
        </g>
      ))}
      <text className="figure-ink" x={x0} y="314">
        {english ? "Three independent repeats of the answer protocol" : "作答协议的三次独立重复"}
      </text>
    </FigureSvg>
  );
}

function MnemosyneArchitecture({ english }: { english: boolean }) {
  const layers = [
    {
      code: "L1",
      title: english ? "Hot" : "热",
      detail: english ? "recent raw sessions · exact match · expensive" : "最近会话原文 · 精确匹配 · 最贵",
      meta: english ? "milliseconds" : "毫秒级",
      note: english ? "first read stop; cool to L2 when full" : "读取路径第一站；写满即向 L2 冷却",
      tone: "accent",
    },
    {
      code: "L2",
      title: english ? "Warm" : "温",
      detail: english ? "semantic pages · compressed · restorable" : "语义页 / 摘要 · 压缩态 · 可按需还原",
      meta: english ? "about 1,800 tokens / page" : "约 1,800 词元 / 页",
      note: english ? "compression serves storage and GC, not answering" : "压缩只服务存储与 GC，不参与回答",
      tone: "gold",
    },
    {
      code: "L3",
      title: english ? "Cold" : "冷",
      detail: english ? "raw archive + vector index · replayable" : "原始归档 + 向量索引 · 全量可重放",
      meta: english ? "full history" : "全量历史",
      note: english ? "soft delete · content hashing · auditable migration" : "软删除；内容哈希去重；迁移日志可审计",
      tone: "muted",
    },
  ];
  return (
    <FigureSvg
      label={
        english
          ? "Three-tier memory architecture: write once, store hot and cold, read through one index."
          : "三层记忆架构：一次写入、冷热分层、统一读取。"
      }
      viewBox="0 0 1000 480"
    >
      <rect className="figure-fill-paper figure-stroke-faint" x="20" y="18" width="960" height="436" rx="20" />
      <text className="figure-muted" x="112" y="70">
        {english ? "write" : "写入"}
      </text>
      <path className="figure-stroke-accent figure-dash" d="M112 88 V352" />
      <path className="figure-fill-accent" d="M105 342 l7 11 7 -11z" />
      <text className="figure-muted" x="920" y="388" textAnchor="middle">
        {english ? "read" : "读取"}
      </text>
      <path className="figure-stroke-teal figure-dash" d="M920 372 V126" />
      <path className="figure-fill-teal" d="M913 136 l7 -11 7 11z" />
      {layers.map((layer, index) => {
        const y = 88 + index * 112;
        return (
          <g key={layer.code}>
            <rect className="figure-fill-paper-soft figure-stroke-faint" x="150" y={y} width="720" height="88" rx="10" />
            <rect
              className={
                layer.tone === "accent"
                  ? "figure-fill-accent"
                  : layer.tone === "gold"
                    ? "figure-fill-gold"
                    : "figure-fill-muted"
              }
              x="150"
              y={y}
              width="7"
              height="88"
              rx="3"
            />
            <text className="figure-ink figure-strong" x="182" y={y + 34}>
              {layer.code} {layer.title}
            </text>
            <text className="figure-ink" x="258" y={y + 34}>
              {layer.detail}
            </text>
            <text className="figure-muted" x="840" y={y + 34} textAnchor="end">
              {layer.meta}
            </text>
            <text className="figure-muted" x="182" y={y + 66}>
              {layer.note}
            </text>
          </g>
        );
      })}
      <path className="figure-stroke-gold" d="M510 176 V198" />
      <path className="figure-fill-gold" d="M503 194 l7 9 7 -9z" />
      <text className="figure-muted" x="530" y="194">
        {english ? "time decay" : "时间衰减"}
      </text>
      <path className="figure-stroke-gold" d="M510 288 V310" />
      <path className="figure-fill-gold" d="M503 306 l7 9 7 -9z" />
      <text className="figure-muted" x="530" y="306">
        GC
      </text>
      <text className="figure-muted" x="150" y="438">
        {english
          ? "read: as-of filter → BM25 + vector RRF → paragraph rerank → budgeted brief (default 10 sessions · ~27.5k tokens)"
          : "读取：as-of 过滤 → BM25 + 向量 RRF → 段落重排 → 预算组装（默认 10 个会话 · 约 27.5k 词元）"}
      </text>
    </FigureSvg>
  );
}

function MnemosyneCost({ english }: { english: boolean }) {
  const x0 = 110;
  const x1 = 930;
  const y0 = 74;
  const y1 = 352;
  const xPositions = [0.05, 0.12, 0.6, 0.72, 0.78, 0.95];
  const points = [
    { x: xPositions[0], y: 154, value: "0.864", label: "oracle", tone: "teal", textX: 18, textY: -12 },
    { x: xPositions[1], y: 186, value: "0.848", label: "", tone: "muted", textX: 18, textY: -12 },
    { x: xPositions[2], y: 232, value: "0.806", label: english ? "glm" : "glm", tone: "teal", textX: 18, textY: -12 },
    { x: xPositions[3], y: 268, value: "0.790", label: english ? "paragraph top-10" : "段落 top-10", tone: "accent", textX: -16, textY: 32, anchor: "end" },
    { x: xPositions[4], y: 230, value: "0.732", label: english ? "TF-IDF session" : "TF-IDF 会话", tone: "muted", textX: 0, textY: 32, anchor: "middle" },
    { x: xPositions[5], y: 250, value: "0.786", label: english ? "top-20 · 2× tokens · −0.4pp" : "top-20 · 词元 ×2 · −0.4pp", tone: "muted", textX: -10, textY: -16, anchor: "end" },
  ];
  return (
    <FigureSvg
      label={
        english
          ? "Cost and accuracy across oracle, paragraph retrieval, and an expanded top-20 budget."
          : "成本与正确率：oracle、段落检索与扩大预算后的 top-20 对照。"
      }
      viewBox="0 0 1000 410"
    >
      <text className="figure-muted" x="36" y="28">
        {english ? "Figure 5 · Cost and accuracy" : "图五 · 成本与精度"}
      </text>
      {[0.7, 0.76, 0.8, 0.84, 0.88].map((value) => {
        const y = y1 - ((value - 0.68) / 0.22) * (y1 - y0);
        return (
          <g key={value}>
            <line className="figure-stroke-faint" x1={x0} y1={y} x2={x1} y2={y} />
            <text className="figure-muted" x={x0 - 14} y={y + 5} textAnchor="end">
              {value.toFixed(2)}
            </text>
          </g>
        );
      })}
      <text className="figure-muted" x="520" y="390" textAnchor="middle">
        {english ? "context tokens per question · logarithmic scale" : "每问上下文词元（对数刻度）"}
      </text>
      {["5k", "10k", "20k", "30k", "50k"].map((label, index) => {
        const x = x0 + [0, 0.22, 0.5, 0.72, 0.98][index] * (x1 - x0);
        return (
          <text key={label} className="figure-muted" x={x} y="374" textAnchor="middle">
            {label}
          </text>
        );
      })}
      {points.map((point) => {
        const x = x0 + point.x * (x1 - x0);
        return (
          <g key={`${point.value}-${point.y}`}>
            <circle
              className={
                point.tone === "teal"
                  ? "figure-fill-teal"
                  : point.tone === "accent"
                    ? "figure-fill-accent"
                    : "figure-fill-muted"
              }
              cx={x}
              cy={point.y}
              r="9"
            />
            <text
              className={point.tone === "accent" ? "figure-accent figure-strong" : point.tone === "teal" ? "figure-ink" : "figure-muted"}
              x={x + point.textX}
              y={point.y + point.textY}
              textAnchor={(point.anchor ?? "start") as "start" | "end" | "middle"}
            >
              {point.value}{point.label ? ` · ${point.label}` : ""}
            </text>
          </g>
        );
      })}
      <text className="figure-muted" x={x0} y="58">
        {english ? "oracle ceiling" : "oracle 上界"}
      </text>
    </FigureSvg>
  );
}

export function MnemosyneFigure({ kind }: { kind: MnemosyneFigureKind }) {
  const { locale } = useI18n();
  const english = locale === "en";
  if (kind === "unit") return <MnemosyneUnit english={english} />;
  if (kind === "effects") return <MnemosyneEffects english={english} />;
  if (kind === "noise") return <MnemosyneNoise english={english} />;
  if (kind === "architecture") return <MnemosyneArchitecture english={english} />;
  return <MnemosyneCost english={english} />;
}
