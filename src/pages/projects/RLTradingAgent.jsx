import PageHero from '../../components/PageHero.jsx'
import styles from './RLTradingAgent.module.css'

import perfFig from '../../assets/images/cs238/performance-comparison.png'

const PDF_URL = `${import.meta.env.BASE_URL}cs238/CS238_RL_Trading_Agent.pdf`

const RESULTS = [
  { strategy: 'POMCP', value: '$14,381.98', ret: '43.82%' },
  { strategy: 'QQQ buy & hold', value: '$13,694.77', ret: '36.95%' },
  { strategy: 'Q-learning', value: '$13,303.30', ret: '33.03%' },
  { strategy: 'VOO buy & hold', value: '$12,047.01', ret: '20.47%' },
]

function RLTradingAgent() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="RL Trading Agent"
        subtitle="Teaching an agent when to tilt from the S&P 500 into tech: Q-learning and POMCP strategies that switch between VOO and QQQ."
        tone="mint"
        radius="top"
        subtitleStyle={{ maxWidth: 760 }}
      >
        <p className={styles.byline}>
          Zoe Hickey, Matthew Ross, Simon Willcox · Stanford AA 228 / CS 238, Autumn 2025
        </p>
        <div className={styles.linkRow}>
          <a className="pill" href={PDF_URL} target="_blank" rel="noreferrer">
            Read the paper (PDF)
          </a>
        </div>
      </PageHero>

      <section className="band band--bottom band--cream">
        <div className="container">
          <article className={styles.article}>
            <h2 className={`display ${styles.h2}`}>The question</h2>
            <p className={styles.paragraph}>
              Technology companies drive a large share of market movement. If an agent could
              tell when tech momentum is building, could it beat simply holding the market? We
              built a portfolio that is always 100% invested, split between the Vanguard S&amp;P
              500 ETF (VOO) and the tech-heavy Invesco QQQ Trust (QQQ). It starts with $10,000
              in VOO, and each day the agent can buy QQQ, sell QQQ, or hold.
            </p>

            <h2 className={`display ${styles.h2}`}>Two ways to frame it</h2>
            <ul className={styles.list}>
              <li>
                <b>Offline Q-learning (fully observable).</b> The state is the gap between
                VOO's and QQQ's MACD momentum, binned into 12 ranges. The agent learns a policy
                from historical prices and then applies it to new data without further updates.
              </li>
              <li>
                <b>POMCP (partially observable).</b> The true market regime (bullish, bearish,
                or neutral) and each fund's trend are hidden, giving 27 hidden states. The agent
                keeps a belief over them, updates it with Bayes' rule from RSI and MACD
                signals, and plans 10 days ahead with Monte Carlo tree search.
              </li>
            </ul>
            <p className={styles.paragraph}>
              Both agents pay a 0.1% transaction cost per trade, and each is rewarded by the
              daily change in portfolio value.
            </p>

            <h2 className={`display ${styles.h2}`}>Results</h2>
            <div className={styles.note}>
              These results come from a synthetic 2019–2020 price series we built with an
              imposed bear-market condition to check that the algorithms behave correctly.
              They are not a backtest on real market prices.
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Strategy</th>
                    <th>Final value</th>
                    <th>Return</th>
                  </tr>
                </thead>
                <tbody>
                  {RESULTS.map((r) => (
                    <tr key={r.strategy}>
                      <td>{r.strategy}</td>
                      <td>{r.value}</td>
                      <td>{r.ret}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figure className={styles.figure}>
              <img
                className={styles.figureImg}
                src={perfFig}
                alt="Cumulative return over 2019–2020 for POMCP, QQQ, Q-learning, and VOO strategies; POMCP ends highest at about 44%"
                loading="lazy"
              />
              <figcaption className={styles.figureCaption}>
                Cumulative return by strategy, starting from $10,000 (synthetic data).
              </figcaption>
            </figure>
            <p className={styles.paragraph}>
              POMCP finished ahead of every benchmark, including holding QQQ alone, because it
              kept switching between the two funds as its beliefs about the market changed.
              Q-learning drifted steadily into QQQ, which had led early in the sample: a
              momentum footprint that comes from its backward-looking, fixed policy. POMCP also
              saw more information (RSI as well as MACD), so a natural next step is to give
              Q-learning the same indicators.
            </p>

            <h2 className={`display ${styles.h2}`}>My role</h2>
            <p className={styles.paragraph}>
              I helped formulate the problem and choose the algorithms, and I wrote the
              literature review, the results discussion, and the conclusion. Matthew implemented
              the Q-learning agent, and Simon implemented the POMCP agent.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}

export default RLTradingAgent
