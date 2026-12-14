import { AriadneFigure, MnemosyneFigure } from "./ArticleFigures";

function AriadneFigureBlock({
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

function MnemosyneFigureBlock({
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

export function AriadneEnglishBody() {
  return (
    <>
      <div className="article-summary">
        <p>
          <strong>Key finding:</strong> giving a model more time does not automatically produce better reasoning. Ariadne-2026, with the mechanism we call SEAM, divides a long reasoning run into commit-ready segments that can be scored independently. After each segment, the system runs a tool, reads the feedback, and decides whether to continue, roll back, or change direction.
        </p>
        <p>
          The result has a clear boundary. SEAM helps optimization tasks that require trial and support rapid verification. It shows no stable advantage on knowledge-heavy tasks that require uninterrupted computation. <strong>SEAM is not a stronger model; it is a stricter execution protocol.</strong>
        </p>
      </div>
      <p>
        Across two task families, the same pattern held: persistent reasoning changes outcomes only when new external information can alter the next round and evidence remains available for rollback.
      </p>

      <section id="origin">
        <h2><span>01</span>Problem: more time is not more useful rounds</h2>
        <p>
          The prototype was called persistent-harness. Our goal was to move a capability limited to a small model allowlist into the application layer so that any compatible model could run multi-round work.
        </p>
        <p>
          The first version treated it as “a larger reasoning budget plus a few native tools.” The engineering work therefore focused on a global clock, cost circuit breakers, and timeout-based continuation.
        </p>
        <p>
          The assumption failed. A larger budget still produced only <strong>one turn</strong>. Persistent reasoning had to turn one turn into <strong>many turns</strong>, each able to read an external result and change its next strategy.
        </p>
        <p>The mechanism is multiplicative:</p>
        <blockquote>outcome ≈ single-turn capability × number of rounds × feedback quality</blockquote>
        <p>
          The three factors multiply rather than add. If any one is zero, the result is zero. The application layer can only move the latter two.
        </p>
        <p>
          The first version also had a state bug: <code>finish_reason</code> was hard-coded to <code>stop</code>. A model that hit its output limit was still recorded as a normal completion. With the truncation signal gone, every claim that “the model finished thinking” rested on a false state.
        </p>
      </section>

      <section id="seam">
        <h2><span>02</span>Method: segment boundaries as token boundaries</h2>
        <p>
          After fixing the state handling, we named the mechanism <strong>SEAM</strong>, or Segmented Execution with Adaptive Monitoring. It creates commit-ready, inspectable boundaries inside a reasoning run.
        </p>
        <AriadneFigureBlock id="figure-1" number="Figure 1" kind="seam">
          The top line is one opaque run. The bottom line turns it into five observable segments. <b>A cut point is a submit point: run the tool, score the segment, and carry the score forward.</b>
        </AriadneFigureBlock>
        <p>
          This is not equivalent to native persistent reasoning. A fully integrated implementation needs the model to call tools inside its reasoning stream and splice results back at token level. OpenAI-compatible APIs do not expose that contract. <code>previous_response_id</code> returned 400 on every upstream we tested, and network isolation through <code>unshare -n</code> failed with EPERM.
        </p>
        <p>
          SEAM is therefore tier 0.5. The model writes a sentinel while thinking, stops immediately, lets an external executor run the tool, and receives the result in a structured brief. <strong>Segment boundaries simulate token boundaries.</strong> SEAM cannot buy depth inside thought; it buys discipline at the level of action.
        </p>
      </section>

      <section id="product">
        <h2><span>03</span>Mechanism: three multiplicative factors</h2>
        <AriadneFigureBlock id="figure-2" number="Figure 2" kind="product">
          Rounds form the horizontal axis and feedback quality the vertical axis; their product is the area. <b>With the same model and tools, changing only the cut can change that area by an order of magnitude.</b>
        </AriadneFigureBlock>
        <p>The application layer can only move the last two factors:</p>
        <ul className="mnemosyne-list">
          <li><strong>Rounds:</strong> how many segments are created, whether a truncated segment can continue, and whether silence is misread as failure.</li>
          <li><strong>Feedback quality:</strong> whether each segment ends with an independent score from 0 to 1.</li>
        </ul>
        <p>
          Feedback quality is the decisive term. In native ReAct, the model decides when it is done, which puts <strong>the scoring authority inside the model</strong>. SEAM removes that authority and gives it to a scorer the model cannot see or modify.
        </p>
      </section>

      <section id="loop">
        <h2><span>04</span>How one segment runs</h2>
        <AriadneFigureBlock id="figure-6" number="Figure 6" kind="loop">
          One segment accepts one action. It is scored immediately, and the score determines the brief that starts the next segment.
        </AriadneFigureBlock>
        <p>Three mechanisms keep the loop from spinning in place. Each came from a real failure:</p>
        <p>
          <strong>Silence exemption.</strong> When the model is only thinking and has not emitted an action, it does not spend a segment or receive a failure. The system gives it a light nudge. Segments count actions, not requests.
        </p>
        <p>
          <strong>Monologue detection.</strong> If output before the first action exceeds a threshold and contains no tool call, the state machine treats it as “finish thinking now, then act.” Brief rebuilding pauses and silence is tolerated. This is a <strong>segment-level state machine</strong>, not a pre-run classifier. We tried pre-run classification and failed; see section 07.
        </p>
        <p>
          <strong>Rollback.</strong> If the score stalls for several segments, the system restores the best checkpoint instead of allowing a long slide.
        </p>
      </section>

      <section id="hmmt">
        <h2><span>05</span>Evidence 1: the cost of cutting HMMT</h2>
        <p>
          The first task family was HMMT November 2026. The contest took place on 7 November 2026, after the release date of DeepSeek Flash, so <strong>the models under test could not have seen it</strong>. Six problems used the same task and budget. The only variable was execution mode.
        </p>
        <p>The first run appeared to support the hypothesis: 45% fewer tokens and 74% faster. We repeated it three times.</p>
        <AriadneFigureBlock id="figure-3" number="Figure 3" kind="hmmt">
          The medians nearly overlap: 54,754 versus 55,463. SEAM’s interquartile range is 3.4× wider. <b>The same configuration can vary by 2.8× in tokens across runs, so a single run is not a valid cost comparison.</b>
        </AriadneFigureBlock>
        <p>
          The only stable difference was shape: median segment count fell from 10 to 5. The reason is straightforward. HMMT rewards one continuous calculation after reading the question; <strong>there is no natural place for an action</strong>. Cutting the run interrupts one long line of thought three times and forces a rebuilt brief each time.
        </p>
        <p>GLM was even more extreme: in segment two it spent 33,078 tokens and 734 seconds without splitting at all.</p>
      </section>

      <section id="sched">
        <h2><span>06</span>Evidence 2: feedback quality in scheduling</h2>
        <p>
          We built a scheduling task: 12 identical machines, 600 jobs, 8 process families, and sequence-dependent setup times. The critical design is that the <strong>setup matrix forms a ring</strong>. Moving one step along the ring is cheap, between 6 and 18; all other moves cost 80 to 140.
        </p>
        <p>
          This makes the most intuitive solution bad. Packing one entire family onto one machine forces an expensive transition between every family. The right shape assigns each machine one contiguous arc of the ring and rotates jobs within that arc. <strong>The structure is not stated in the prompt; it has to be discovered from data.</strong>
        </p>
        <AriadneFigureBlock id="figure-4" number="Figure 4" kind="sched">
          We raised the threshold from 6,433 to 5,600 because the agent reached 5,478, only 0.8% above the load lower bound. <b>After that, a perfect score requires a real search; a one-shot intuitive solution reaches no more than 0.42.</b>
        </AriadneFigureBlock>
        <div className="mnemosyne-table-wrap">
          <table>
            <thead><tr><th>Arm</th><th>n</th><th>Pass rate</th><th>Median segments</th><th>Median tokens</th><th>Median wall clock</th></tr></thead>
            <tbody>
              <tr><td>Native (DeepSeek)</td><td>6</td><td>5/6</td><td>12</td><td>113,765</td><td>228s</td></tr>
              <tr><td>SEAM (DeepSeek)</td><td>7</td><td><strong>7/7</strong></td><td><strong>8</strong></td><td><strong>77,805</strong></td><td><strong>106s</strong></td></tr>
              <tr><td>Native (GLM)</td><td>2</td><td>2/2</td><td>12</td><td>78,151</td><td>826s</td></tr>
              <tr><td>SEAM (GLM)</td><td>2</td><td>2/2</td><td>6.5</td><td><strong>48,190</strong></td><td><strong>170s</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Both native failures had the same shape: 12 segments, more than 100k tokens, one final run of the solver, then a declaration of completion before the score cleared the threshold. The model could revise twelve times but validate only once.
        </p>
        <p>
          SEAM validates after every revision. <strong>Every segment receives a score</strong>, which is the third factor in the multiplicative model. The first two factors are held constant; only feedback quality changes.
        </p>
        <p>
          One counterintuitive detail: SEAM’s token range is wider, from 37k to 176k, because it keeps trying until the score clears the threshold. Native runs cluster around 100–120k and are stably either successful or unsuccessful. <strong>The extra variance is the cost of not giving up.</strong>
        </p>
      </section>

      <section id="void">
        <h2><span>07</span>Evaluation discipline: failures and falsification</h2>
        <p>This section matters more than the results. Without these fixes, every number that followed would have been invalid.</p>
        <p>
          <strong>Scorer leak.</strong> The scorer lived inside the workspace with its answer key in plain text. The model <code>cat</code>-ed it and wrote all six answers in 2.5 seconds. An earlier claim of “6/6, six seconds, 8,923 tokens” was discarded. Fix: move the scorer into a task-private directory and call it by absolute path.
        </p>
        <p>
          <strong>Network leak.</strong> The model downloaded the official PDF from inside the sandbox. Without root, <code>unshare -n</code> returned EPERM, so we enforced denial at execution time: <code>curl</code>, <code>wget</code>, <code>nc</code>, <code>ssh</code>, <code>pip install</code>, and <code>git clone</code> are rejected.
        </p>
        <p>
          <strong>Scorer escape.</strong> This was the worst case. The scorer used <code>__file__</code> and therefore read the <strong>real task directory instead of the sandbox copy</strong>. The model wrote <code>schedule.json</code> into the real directory through an absolute path; the scorer accepted it and reported 5,509. The next native run started with <code>baseline-already-passed</code> and ended immediately. Fix: the scorer reads <code>os.getcwd()</code>, accepts only the sandbox copy, and literal answer files are deleted.
        </p>
        <p>
          The common rule is simple: <strong>pin scorer paths inside the sandbox and keep critical constants out of any filesystem the model can read.</strong> Otherwise the benchmark measures how quickly the model finds answers, not how well it solves problems.
        </p>
        <p>
          One more negative result: <strong>pre-run static classification</strong>. A probe measured tokens before the first action; on general tasks it produced DeepSeek 37 and GLM 23, classifying both as explorers. Yet in the real GLM run, segment one consumed 931 seconds and segment two consumed 33k tokens. <strong>For the same model and prompt, monologue depends on that moment, not on model identity.</strong> <code>--mode auto</code> is now a known failure.
        </p>
      </section>

      <section id="cross">
        <h2><span>08</span>Explanation: task shape beats model family</h2>
        <p>
          We once believed in model tiers: DeepSeek was an action model, GLM was a thinking model, and only the former suited SEAM.
        </p>
        <AriadneFigureBlock id="figure-5" number="Figure 5" kind="cross">
          The same GLM is 58% slower on HMMT and 79% faster on scheduling. <b>Task shape decides the outcome, not model identity.</b>
        </AriadneFigureBlock>
        <p>
          The better description is a “model × task tier.” Knowledge-heavy tasks push a model toward the thinking layer; optimization tasks pull it back toward the action layer.
        </p>
        <p>
          On HMMT, GLM spent 33k tokens in its second segment. On scheduling, it used 12 segments with one action each, nearly the same shape as DeepSeek.
        </p>
        <p>
          The earlier claim that “GLM is naturally monologic” becomes: <strong>HMMT simply leaves no room for actions.</strong>
        </p>
      </section>

      <section id="boundaries">
        <h2><span>09</span>Scope</h2>
        <p>The results must be read with four constraints.</p>
        <p><strong>Small sample size.</strong> DeepSeek has 13 runs and GLM has 6. The direction is consistent, but this is not enough to estimate confidence intervals. A statistical claim needs at least 10 runs per arm.</p>
        <p><strong>Only one category of optimization task.</strong> The scheduling problem has a clear lower bound and a continuous score. On pass/fail tasks, feedback quality can collapse and the conclusion may not hold.</p>
        <p><strong>The threshold is artificial.</strong> 5,600 comes from the fact that the agent reached 5,478, so we moved the threshold. It is an empirical bar, not a reproducible upper bound.</p>
        <p><strong>Cost is not monetized.</strong> All runs use price=0. Token counts are comparable; monetary cost is not.</p>
        <p>
          One final point: <strong>SEAM does not make a model smarter.</strong> It only helps a model waste fewer steps in a fixed amount of time. Any expectation that it raises the capability ceiling will be falsified by tasks like HMMT.
        </p>
        <p>
          To decide whether a task merits SEAM, ask three questions: Can evaluation complete in seconds? Does a failed attempt produce an immediate signal? Is the threshold close to optimal? All three must be yes.
        </p>
      </section>

      <section id="name">
        <h2><span>10</span>Why Ariadne</h2>
        <p>Ariadne gave Theseus more than a ball of thread.</p>
        <p>
          The thread was paid out on entry, an anchor was left at each interval, and a wrong turn could be reversed by following the line back to the previous fork. <strong>The thread is not navigation; it is a rollback mechanism.</strong>
        </p>
        <p>The mapping is direct:</p>
        <div className="mnemosyne-table-wrap ariadne-mapping-table">
          <table>
            <thead><tr><th>Mythic action</th><th>Mechanism action</th></tr></thead>
            <tbody>
              <tr><td>Thread</td><td>Feedback signal (<code>SIGNAL: 0.xxxx</code>)</td></tr>
              <tr><td>Pay out thread and leave anchors</td><td>Submit once per segment and emit a <code>report.json</code></td></tr>
              <tr><td>Backtrack to the previous fork</td><td>Signal stalls → restore the best checkpoint</td></tr>
              <tr><td>The thread cannot break</td><td>Segments must remain connected through a complete reasoning recap</td></tr>
              <tr><td>Use the accumulated thread to escape</td><td>Converge on the threshold through accumulated scores</td></tr>
            </tbody>
          </table>
        </div>
        <p>SEAM is the action. Ariadne is the thread. One cuts; the other connects.</p>
        <blockquote>Do not make the model think longer. Make it know where it stands at every fork.</blockquote>
      </section>

      <section id="references">
        <h2><span>11</span>References</h2>
        <ul className="mnemosyne-list">
          <li><a href="https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/">How two settings tripled our score on ARC-AGI-3</a></li>
          <li><a href="https://openai.com/index/research-acceleration-jagged-frontier/">Research acceleration: The jagged frontier</a></li>
          <li><a href="https://openai.com/index/introducing-gpt-6-3-astra/">Introducing GPT-6.3 Astra (persistent mode)</a></li>
          <li><a href="https://openai.com/index/safety-and-alignment-in-an-era-of-long-horizon-models/">Safety and alignment in an era of long-horizon models</a></li>
          <li><a href="https://alignment.openai.com/cot-monitorability-model-lifecycle/">What affects chain-of-thought monitorability across the model lifecycle?</a></li>
        </ul>
      </section>

      <footer>
        Ariadne-2026 · mechanism: SEAM. Data from HMMT November 2026 (six problems) and sched_multi (12 machines, 600 jobs), using DeepSeek V4.1 Flash and GLM 5.3 Flash with multiple full reruns. This is a technical introduction, not a benchmark-board claim. Absolute results are not comparable across batches; compare paired runs from the same batch only.
      </footer>
    </>
  );
}

export function MnemosyneEnglishBody() {
  return (
    <>
      <p>
        A memory system rarely succeeds because it can hold more. We tested that assumption across 500 questions. Showing a model more history barely improved its answers. What changed outcomes was deciding which slice of history it could see, and what it was allowed to say when evidence was insufficient.
      </p>

      <section id="origin">
        <h2><span>01</span>The first assumption</h2>
        <p>
          The prototype was called StreamingMemo. Its premise was modest: context windows are finite, so compress long conversations into semantic pages, each with a title, summary, and keywords, and retrieve only pages. It sounded both token-efficient and human-like.
        </p>
        <p>
          The result was poor. Compressing context to 1,775 tokens produced 0.488 accuracy. Word-level retrieval of 25,000 tokens of raw conversation produced 0.750 on the same questions. Rehydrating compressed pages on demand cost 38,000 tokens and reached only 0.690: more expensive and worse.
        </p>
        <p>
          This was not a tuning failure. For question answering, compression is a lossy representation, and on-demand restoration does not recover enough to compete. We kept the module, but stopped asking it to answer. It now stores; it does not reason.
        </p>
      </section>

      <section id="unit">
        <h2><span>02</span>The unit is the paragraph, not the session</h2>
        <p>
          The second finding came from retrieval that recalled a lot but still missed answers. Session-level TF-IDF reached 0.863 evidence recall across 500 questions, but only 0.732 accuracy. Splitting the corpus into 800-character paragraphs and using the best paragraph as the session score raised recall to 0.940 and accuracy to 0.790. In a paired run on the same questions, that was <strong>+5.8 percentage points</strong>, McNemar p=9.1×10⁻⁴.
        </p>
        <p>
          The cause is ordinary. A session may contain two or three thousand tokens while the answer occupies one sentence. Scoring the whole session averages the signal with all surrounding noise. Almost all of the gain came from multi-session questions (<strong>+15.0pp</strong>), where facts must be assembled across several conversations and session-level ranking most easily dilutes the decisive paragraph.
        </p>
        <MnemosyneFigureBlock id="figure-1" number="Figure 1" kind="unit">
          Both paths retrieve roughly the same number of tokens from the same history: the top path retrieves two whole sessions, the bottom path ten paragraphs. <b>The top path carries the answer together with all the context that dilutes it.</b> The illustration uses the mechanism; numbers come from the paired 500-question run.
        </MnemosyneFigureBlock>
      </section>

      <section id="protocol">
        <h2><span>03</span>Answer protocol is the dominant variable</h2>
        <p>
          The third finding felt like an accident. We ran a validity control that supplied only evidence sessions, guaranteeing that the answer was present. On DeepSeek, <strong>37.8%</strong> of questions were still refused or hedged.
        </p>
        <p>Retrieval had put the answer in context; the model still said the history did not contain it.</p>
        <p>
          We changed one instruction: if any detail in the history supports an answer, answer; say “I don’t know” only when the question asks about something the history never mentions. Refusal fell from 37.8% to 4.4%, and accuracy rose from 0.562 to 0.780. Same model, same context, one paragraph changed.
        </p>
        <p>
          This is not a generic “stronger prompt.” Hy3 gained +5.4pp (17.4%→1.4%); GLM 5.3 Flash gained only +0.4pp (11.8%→3.0%). The three backbones followed a monotonic dose-response curve: <strong>the effect was roughly the rate at which the default prompt refused evidence that was already in context.</strong>
        </p>
        <p>
          Retrieval determines whether the model can see evidence. Protocol determines whether it dares to use it. One is a systems problem and the other is a behavior problem. They cannot substitute for each other, so “answer when supported; refuse only when never mentioned” became a fixed protocol.
        </p>
        <MnemosyneFigureBlock id="figure-2" number="Figure 2" kind="effects">
          Left: evidence is fixed and only the protocol changes; the three backbones gain +21.8, +5.4, and +0.4pp. Right: protocol is fixed and only the retrieval representation changes; all three lose exactly 5.8pp. <b>The protocol effect is backbone-specific; the representation gap is systemic.</b>
        </MnemosyneFigureBlock>
      </section>

      <section id="retraction">
        <h2><span>04</span>We retracted one of our own conclusions</h2>
        <p>
          One experiment added question-type-specific instructions and gained 6 to 9 points on 120 questions. It looked strong. It disappeared on replication.
        </p>
        <p>
          Worse, the noise check showed that the same configuration on the same question set varied by <strong>3.6 to 6.0 percentage points</strong> across batches. Any difference smaller than 6pp was therefore uninterpretable, including the one we had just written into the report.
        </p>
        <p>
          Since then we accept only two forms of evidence: same-batch paired tests (McNemar) and effects far above the noise floor. Two results survive. The answer protocol gains +16.9, +18.1, and +25.3pp in three independent repeats, with the smallest at 2.8× the gate. The other is a negative result: expanding retrieval from top-10 to top-20 doubled tokens while accuracy moved from 0.790 to 0.786, p=0.89.
        </p>
        <MnemosyneFigureBlock id="figure-3" number="Figure 3" kind="noise">
          The horizontal axis is effect size. The gray band is measured cross-batch variation; the dashed line is the 6pp gate. <b>Paragraph retrieval’s +5.8pp sits exactly on the gate.</b> It survives because of the paired 500-question run, not a cross-batch comparison. All three protocol effects clear the gate by more than 2×.
        </MnemosyneFigureBlock>
      </section>

      <section id="architecture">
        <h2><span>05</span>Mnemosyne-2026</h2>
        <p>The current system is Mnemosyne-2026. It has three parts.</p>
        <p>
          <strong>Write.</strong> Incoming sessions are split into 800-character paragraphs and indexed twice: BM25 for lexical matching, embeddings for semantics. Content hashes deduplicate, updates use upsert, and deletion is soft. Writes become visible immediately or can be merged in batches when throughput matters more than latency.
        </p>
        <p>
          <strong>Store.</strong> Three tiers. L1 holds recent raw sessions and is precise but expensive. L2 holds semantic pages and summaries in compressed form with on-demand restoration. L3 holds the raw archive and vector index, cold and cheap. Time decay and access frequency move data between tiers, and every migration is auditable.
        </p>
        <p>
          <strong>Read.</strong> First apply an as-of filter so the model sees only memory that existed before the question. Fuse BM25 and vector results with RRF, rerank at paragraph level, then assemble context against a budget: ten sessions and roughly 27,500 tokens by default. A fixed protocol produces the answer: answer when supported; refuse only when never mentioned.
        </p>
        <p>
          The streaming and offline paths were equivalent on all 500 questions (TF-IDF path, 500/500). The semantic path passed probe-level integration with 1.000 gold coverage while only 19.7% of the active index was populated.
        </p>
        <MnemosyneFigureBlock id="figure-4" number="Figure 4" kind="architecture">
          Writes enter once, storage is tiered by temperature, and reads treat all three tiers as one index. <b>Compression moved from “answering” to “storage”</b>, the only correct use we found for it. Token values show the default budget.
        </MnemosyneFigureBlock>
      </section>

      <section id="numbers">
        <h2><span>06</span>Numbers</h2>
        <p>Every deployable configuration used the same answer protocol, the same 500 questions, and the same day. Absolute results are not comparable across batches, so the table contains only same-batch controls.</p>
        <div className="mnemosyne-table-wrap">
          <table>
            <thead><tr><th>Configuration</th><th>Objective accuracy</th><th>LLM judge</th><th>Context tokens</th></tr></thead>
            <tbody>
              <tr><td>glm-5.3-flash · balanced · paragraph top-10 (deployable)</td><td><strong>0.806</strong></td><td>0.886</td><td>27,531</td></tr>
              <tr><td>glm · oracle (retrieval ceiling, not deployable)</td><td>0.864</td><td>0.946</td><td>5,956</td></tr>
              <tr><td>DeepSeek-v4.1-flash · same configuration</td><td>0.790</td><td>0.852</td><td>27,531</td></tr>
              <tr><td>Hy3 · same configuration</td><td>0.776</td><td>0.812</td><td>27,756</td></tr>
              <tr><td>LongMemEval-M (about 475 sessions/example) · two-stage</td><td>0.728</td><td>0.764</td><td>25,954</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mnemosyne-note">
          LLM judge scores are self-judged by each backbone and are not fully comparable with cross-model GPT-4o judging on public leaderboards. The objective column uses a consistent definition. At M scale, the same configuration gains +6.2pp objective and +4.0pp LLM over TF-IDF (p=0.0225).
        </p>
        <MnemosyneFigureBlock id="figure-5" number="Figure 5" kind="cost">
          Cost is horizontal and accuracy vertical. <b>Raising the budget from 27k to 53k moves the point right, not up.</b> Oracle uses the fewest tokens and reaches the highest score because it does not retrieve; it is a ceiling, not a product.
        </MnemosyneFigureBlock>
      </section>

      <section id="boundaries">
        <h2><span>07</span>Boundaries</h2>
        <p>Four caveats are required to read the numbers correctly.</p>
        <p><strong>Oracle is not a product.</strong> Deployable accuracy is 0.806; the oracle ceiling is 0.864. The 5.8pp gap is the systemic difference between paragraph representation and complete evidence sessions. It remains 5.8pp across all three backbones; only a better retrieval representation can close it.</p>
        <p><strong>The judge is part of the measured system.</strong> The same submission scores 0.946 self-judged, 0.938 cross-judged, and 0.944 under the official GPT-style protocol, a spread under 0.8pp. The result is judge-robust, but citations must name the judge.</p>
        <p><strong>There is only one data family.</strong> LongMemEval-S and M contain 500 questions. S has 39–61 sessions per example; M has about 475. Other domains and multimodal history were not tested.</p>
        <p><strong>Absolute numbers carry their batch.</strong> The same configuration varies by 3.6–6.0pp across batches. Cite dates and trust paired comparisons only.</p>
      </section>

      <section id="name">
        <h2><span>08</span>The name</h2>
        <p>
          Mnemosyne is the daughter of Uranus and Gaia and the mother of the nine Muses. In Hesiod’s genealogy, memory is not one craft among many; it is the condition that makes every craft possible.
        </p>
        <p>StreamingMemo described an implementation. Mnemosyne-2026 describes what the implementation is trying to become.</p>
        <blockquote>Remember what should be remembered. And when the evidence is not there, say so.</blockquote>
      </section>

      <footer>
        Mnemosyne-2026 · formerly StreamingMemo. Data from LongMemEval-S (500 questions) and LongMemEval-M (500 questions, roughly 475 sessions each), across three backbones and multiple full reruns. Scores use objective matching; LLM judging is listed separately. This is a technical introduction, not a benchmark-board claim. A same-protocol comparison with published systems is not yet complete.
      </footer>
    </>
  );
}
