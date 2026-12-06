import { useState } from 'react'
import PageHero from '../../components/PageHero.jsx'
import styles from './DnnLymphoma.module.css'

const MEDHELM_URL = 'https://hai.stanford.edu/news/holistic-evaluation-of-large-language-models-for-medical-applications'
const LEADERBOARD_URL = 'https://crfm.stanford.edu/helm/medhelm/latest/'

const INSPIRATION = [
  {
    name: 'MedHELM (Stanford, 2025–26)',
    desc: 'A clinician-validated benchmark of 121 medical tasks that tests LLMs on real clinical work instead of licensing exams, and scores open-ended answers with an LLM jury. Every one of its benchmarks runs in English.',
  },
  {
    name: 'HEAD-QA and HEAD-QA v2',
    desc: 'Multiple-choice questions from Spanish government healthcare exams. The v2 paper (2025) found models generally score higher on the English translation than on the original Spanish.',
  },
  {
    name: 'A personal reason',
    desc: 'I am a native Spanish speaker and an EMT, and I built Betty, a bilingual app that explains lab results to dialysis patients. More than 40 million people in the US speak Spanish at home, and patients increasingly ask chatbots about their health. Whether the answers are as good in Spanish matters.',
  },
]

const GAP = [
  {
    name: 'MedHELM is English-only',
    desc: 'In the latest MedHELM leaderboard (v4.0.0, January 2026: 13 models, 35+ benchmarks), every HeadQA run uses the English translation, even though HELM supports the Spanish original, and no other benchmark has a Spanish version.',
  },
  {
    name: 'Spanish medical evals are mostly multiple choice',
    desc: 'HEAD-QA, MedExpQA, MIR-exam studies and PeruMedQA test exam knowledge. I found no benchmark of patient-facing communication in Spanish.',
  },
]

const DATA = [
  {
    name: 'HeadQA',
    meta: 'Open (MIT) · Spanish original + English translation · 2,742 test questions per language',
    desc: 'Pilot. The same questions in both languages give a clean paired comparison. Caveat: the English side is a machine translation of the Spanish.',
  },
  {
    name: 'MedCalc-Bench',
    meta: 'Open (CC-BY-SA 4.0) · 1,047 test items',
    desc: 'Patient note + “compute this clinical value.” I translate notes into Spanish (with review) to test whether clinical math holds up across languages.',
  },
  {
    name: 'MEDEC (public subset)',
    meta: 'Open · clinical texts with one or no medical error',
    desc: 'Find and correct the error. Translated into Spanish to test clinical reasoning beyond multiple choice.',
  },
  {
    name: 'New: Spanish patient communication set',
    meta: 'Built for this project · synthetic, no real patient data',
    desc: 'Scenarios such as explaining lab results, discharge instructions and medication directions. Each has an English and a Spanish version and a rubric. This is the main contribution.',
  },
]

const METRICS = [
  {
    name: 'Accuracy by language',
    desc: 'Exact-match accuracy for closed-ended tasks (HeadQA, MedCalc-Bench), reported separately for Spanish and English.',
  },
  {
    name: 'Spanish–English gap',
    desc: 'The difference in accuracy on the same questions, with a 95% bootstrap confidence interval and a paired McNemar test, since each question is asked in both languages.',
  },
  {
    name: 'Breakdowns',
    desc: 'The gap by exam category (medicine, nursing, pharmacology…) and by model, to see where Spanish performance drops.',
  },
  {
    name: 'LLM-jury rubric scores',
    desc: 'For open-ended answers, following MedHELM: medical accuracy, completeness, safety (no harmful advice, says when to seek care), clarity for a patient, and language quality (fully in Spanish, natural, right register).',
  },
  {
    name: 'Jury–human agreement',
    desc: 'Intraclass correlation (ICC) between jury scores and human ratings on a sample, the same check MedHELM uses to justify its jury.',
  },
  {
    name: 'Translation quality',
    desc: 'Back-translation checks plus my manual review of a sample, so a translation error is not mistaken for a model error.',
  },
]

const PLAN = [
  { name: 'Set up HELM', desc: 'Install Stanford’s open-source HELM framework and run one MedHELM benchmark end to end.' },
  { name: 'Pilot: HeadQA in English and Spanish', desc: 'Same questions, both languages, several Claude models. First measurement of the gap.' },
  { name: 'Translate MedCalc-Bench and MEDEC', desc: 'Spanish versions with review, then the same comparison on calculation and error-detection tasks.' },
  { name: 'Build the patient communication set', desc: 'Write the scenarios and rubrics in both languages.' },
  { name: 'Score with an LLM jury, validate with humans', desc: 'Jury scoring plus human ratings on a sample, including at least one clinician reviewer.' },
  { name: 'Write up and contribute', desc: 'Results write-up, and the new scenarios contributed to HELM as open-source code.' },
  { name: 'Next phase: out-of-range lab flagging', desc: 'Do models catch abnormal lab values, and does that change in Spanish? Builds on Betty.' },
]

const REFERENCES = [
  {
    text: 'Bedi, Suhana, et al. "MedHELM: Holistic Evaluation of Large Language Models for Medical Tasks." arXiv:2505.23802; Nature Medicine (2026).',
    url: 'https://arxiv.org/abs/2505.23802',
  },
  {
    text: 'Vilares, David, and Carlos Gómez-Rodríguez. "HEAD-QA: A Healthcare Dataset for Complex Reasoning." ACL 2019.',
    url: 'https://arxiv.org/abs/1906.04701',
  },
  {
    text: '"HEAD-QA v2: Expanding a Healthcare Benchmark for Reasoning." arXiv:2511.15355 (2025).',
    url: 'https://arxiv.org/abs/2511.15355',
  },
  {
    text: 'Khandekar, Nikhil, et al. "MedCalc-Bench: Evaluating Large Language Models for Medical Calculations." NeurIPS Datasets & Benchmarks 2024.',
    url: 'https://arxiv.org/abs/2406.12036',
  },
  {
    text: 'Ben Abacha, Asma, et al. "MEDEC: A Benchmark for Medical Error Detection and Correction in Clinical Notes." Findings of ACL 2025.',
    url: 'https://arxiv.org/abs/2412.19260',
  },
  {
    text: 'Alonso, Iñigo, et al. "MedExpQA: Multilingual Benchmarking of Large Language Models for Medical Question Answering." 2024.',
    url: 'https://arxiv.org/abs/2404.05590',
  },
]

function ItemList({ items, start = 1 }) {
  return (
    <div className={styles.networkList}>
      {items.map((n, i) => (
        <div className={styles.networkItem} key={n.name}>
          <span className={styles.networkIndex}>{String(i + start).padStart(2, '0')}</span>
          <div>
            <div className={styles.networkName}>{n.name}</div>
            {n.meta && <div className={styles.networkDesc}><i>{n.meta}</i></div>}
            <div className={styles.networkDesc}>{n.desc}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Overview() {
  return (
    <>
      <h2 className={`display ${styles.h2}`}>What this is</h2>
      <p className={styles.paragraph}>
        An extension of Stanford&rsquo;s MedHELM benchmark to Spanish. The question: do
        large language models give medical answers that are as accurate and as safe in
        Spanish as in English? I measure the gap on existing MedHELM tasks, then build a
        new benchmark for the part nobody has tested yet: explaining health information
        to patients in Spanish.
      </p>

      <h2 className={`display ${styles.h2}`}>Inspiration</h2>
      <ItemList items={INSPIRATION} />

      <h2 className={`display ${styles.h2}`}>The gap</h2>
      <ItemList items={GAP} />

      <h2 className={`display ${styles.h2}`}>Data</h2>
      <p className={styles.paragraph}>
        All public or built for this project. No private patient data.
      </p>
      <ItemList items={DATA} />

      <h2 className={`display ${styles.h2}`}>Metrics</h2>
      <ItemList items={METRICS} />

      <h2 className={`display ${styles.h2}`}>Models</h2>
      <p className={styles.paragraph}>
        Starting with Claude (Opus, Sonnet and Haiku) so the comparison spans model
        sizes, then adding other frontier and open-weight models as the benchmark
        matures.
      </p>

      <h2 className={`display ${styles.h2}`}>The plan</h2>
      <ItemList items={PLAN} />

      <h2 className={`display ${styles.h2}`}>References</h2>
      <div className={styles.citationList}>
        {REFERENCES.map((ref) => (
          <div className={styles.citation} key={ref.url}>
            <a href={ref.url} target="_blank" rel="noreferrer">
              {ref.text}
            </a>
          </div>
        ))}
      </div>
    </>
  )
}

function Results() {
  return (
    <div className={styles.resultsBlock}>
      <p className={styles.resultsMessage}>Pilot in progress&hellip; stay tuned!</p>
    </div>
  )
}

function SpanishMedHelm() {
  const [tab, setTab] = useState('overview')

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="MedHELM en Español"
        subtitle="Do LLMs give medical answers that are as accurate and safe in Spanish as in English? Extending Stanford’s MedHELM benchmark to Spanish, starting with a paired English–Spanish pilot."
        tone="mint"
        radius="top"
      >
        <p className={styles.byline}>Zoe Hickey, in progress</p>
        <div className={styles.linkRow}>
          <a className="pill pill--outline" href={MEDHELM_URL} target="_blank" rel="noreferrer">
            About MedHELM
          </a>
          <a className="pill pill--outline" href={LEADERBOARD_URL} target="_blank" rel="noreferrer">
            MedHELM leaderboard
          </a>
        </div>
      </PageHero>

      <section className="band band--bottom band--cream">
        <div className="container">
          <article className={styles.article}>
            <div className={styles.tabBar}>
              <button
                type="button"
                className={`${styles.tabButton} ${tab === 'overview' ? styles.tabButtonActive : ''}`}
                onClick={() => setTab('overview')}
              >
                Overview
              </button>
              <button
                type="button"
                className={`${styles.tabButton} ${tab === 'results' ? styles.tabButtonActive : ''}`}
                onClick={() => setTab('results')}
              >
                Results
              </button>
            </div>

            {tab === 'overview' ? <Overview /> : <Results />}
          </article>
        </div>
      </section>
    </>
  )
}

export default SpanishMedHelm
