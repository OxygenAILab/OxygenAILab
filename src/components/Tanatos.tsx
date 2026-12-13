import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";

type Wave = { x: number; y: number; born: number };

function RippleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let pitch = 13;
    let frame = 0;
    let lastWave = 0;
    const waves: Wave[] = [];
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      pitch = Math.max(13, Math.sqrt((width * height) / 2200));
    };
    const add = (x: number, y: number) => {
      waves.push({ x, y, born: performance.now() / 1000 });
      if (waves.length > 6) waves.shift();
    };
    const draw = (nowMs: number) => {
      const now = nowMs / 1000;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, width, height);
      for (let y = pitch / 2; y < height; y += pitch) {
        for (let x = pitch / 2; x < width; x += pitch) {
          let dx = 0;
          let dy = 0;
          let energy = 0;
          for (const wave of waves) {
            const age = now - wave.born;
            if (age < 0 || age > 2.4) continue;
            const vx = x - wave.x;
            const vy = y - wave.y;
            const distance = Math.hypot(vx, vy) || 1;
            const amount = 22 * Math.sin(((distance - 260 * age) / 74) * Math.PI * 2) * Math.exp(-1.9 * age);
            dx += (vx / distance) * amount;
            dy += (vy / distance) * amount;
            energy += Math.abs(amount);
          }
          context.fillStyle = `rgba(0,0,0,${Math.min(.86, .18 + energy / 35)})`;
          context.beginPath();
          context.arc(x + dx, y + dy, 1.3 + Math.min(1.1, energy / 20), 0, Math.PI * 2);
          context.fill();
        }
      }
      while (waves.length && now - waves[0].born > 2.4) waves.shift();
      frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (performance.now() - lastWave < 260) return;
      lastWave = performance.now();
      const rect = canvas.getBoundingClientRect();
      add(event.clientX - rect.left, event.clientY - rect.top);
    };
    const down = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      add(event.clientX - rect.left, event.clientY - rect.top);
    };
    resize();
    add(canvas.clientWidth / 2, canvas.clientHeight * .58);
    if (!reduced) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerdown", down);
      frame = requestAnimationFrame(draw);
    } else {
      draw(performance.now());
      cancelAnimationFrame(frame);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
    };
  }, []);

  return <canvas ref={canvasRef} className="tanatos-ripple" aria-hidden="true" />;
}

export default function Tanatos() {
  const { locale } = useI18n();
  const capabilities = [
    ["Odysseus", "学习路径：观察模型如何选择、保留和重组经验。", "Learning path: observing how models select, retain, and reorganize experience."],
    ["Melete", "推理优化：验证更稳定的探索深度与计算分配。", "Reasoning optimization: testing more stable exploration depth and compute allocation."],
    ["Peito", "自我迭代：让模型在受控边界内修正策略。", "Self-iteration: allowing models to revise strategy inside controlled boundaries."],
  ];

  return (
    <main id="main" className="tanatos-page tanatos-intro-page">
      <section className="tanatos-hero">
        <RippleField />
        <div className="container tanatos-hero-content">
          <span className="tanatos-family-title">Clio</span>
          <h1>
            <span>Introducing</span>
            <span>Clio-1 Thanatos</span>
          </h1>
          <h2>{locale === "zh" ? "一切的开始。万事开头难。" : "Every system begins with a first experiment."}</h2>
          <div className="tanatos-intro-actions">
            <a className="tanatos-hero-link" href="/index/thanatos-prometheus/">
              {locale === "zh" ? "了解 Thanatos 已投入实验" : "Explore the experiment"}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="container tanatos-intro-summary">
        <p>{locale === "zh" ? "验证实验模型" : "Validation model"}</p>
        <h2>{locale === "zh" ? "用权重迁移验证前沿构想。" : "Validating frontier ideas through weight transfer."}</h2>
        <p>
          {locale === "zh"
            ? "Thanatos 不做传统从头预训练，而是通过可解释性分析、模块消融和定向后训练，验证 Odysseus、Melete 与 Peito 三项核心技术。"
            : "Rather than starting with conventional pretraining from scratch, Thanatos uses interpretability analysis, module ablation, and targeted post-training to validate Odysseus, Melete, and Peito."}
        </p>
      </section>
      <section className="container tanatos-capabilities">
        {capabilities.map(([title, zhCopy, enCopy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{locale === "zh" ? zhCopy : enCopy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
