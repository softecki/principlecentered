import Link from "next/link";
import { UnderstandNav } from "@/components/understand-nav";
import { interpretationRows, tomatoRows } from "@/content/understand";

export const metadata = { title: "See Differently · The Power of a Paradigm · The Principle-Centered Person" };

export default function UnderstandPage() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">The 7 Habits · before Habit 5</p>
        <h1 className="toc-heading">See Differently</h1>
        <p className="toc-intro">The Power of a Paradigm — a guided reading of how maps shape what we see, then a practice of emotion and reason together.</p>
      </section>
      <UnderstandNav />
      <article className="doc-prose" style={{ maxWidth: "46rem" }}>
        <h2 className="doc-h2">The Power of a Paradigm</h2>
        <p>
          Before the habits can be practiced, a person has to see the maps already in use. A paradigm is a model, theory, perception, assumption, or frame of reference: the way we perceive, understand, and interpret. A useful picture is a map. The map is not the territory. If the map is wrong, harder effort and a better attitude still leave you lost. Diligence and attitude matter after the map is accurate.
        </p>
        <p>
          Each of us carries maps of the way things are and maps of the way things should be. We interpret experience through them, often without noticing. Attitudes and behavior grow out of those assumptions.
        </p>
        <p>
          The exercise that follows is a perception demonstration. Two people can look at the same lines, disagree, and both be right, because each is organizing the same facts through a different frame. Conditioning can do this in seconds. A lifetime of family, school, work, and culture does it more deeply. We see the world, not as it is, but as we are — or as we have been conditioned to see it. Facts still exist. Meaning does not appear apart from interpretation. The more aware we become of our maps, the more we can examine them, test them, and listen for a larger view.
        </p>
        <p>
          Stephen Covey uses this lesson to prepare Habit 5: Seek First to Understand, Then to Be Understood. The long classroom story belongs to his book. This app keeps the exercise, the pictures, and the practice that follows.
        </p>
      </article>

      <section className="report-section">
        <h2 className="doc-h2">Perception, psychology, and Habit 5</h2>
        <div className="doc-prose">
          <p>The young woman–old woman illusion is not primarily a test of logic; it is a demonstration of human perception and psychology. We don’t always see reality exactly as it is; we interpret what we see through our existing mental frameworks.</p>
          <h3 className="doc-h3">1. What happens psychologically?</h3>
          <p>When you look at the drawing, you might initially see a young woman. Someone else might immediately see an old woman. Both people are looking at exactly the same image, but their brains organize and interpret the visual information differently. Perception is not simply receiving information. The brain actively interprets information using previous experiences, expectations, attention, existing knowledge, and mental conditioning. Psychologists often describe this as perceptual set: our readiness to perceive something in a particular way.</p>
          <h3 className="doc-h3">2. What is Covey teaching through this illusion?</h3>
          <p>A paradigm is a mental framework through which we understand and interpret the world. The event may be the same, but the interpretation differs.</p>
        </div>
        <div className="interpretation-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="interpretation-table">
            <thead>
              <tr>
                <th>Situation</th>
                <th>Person A’s interpretation</th>
                <th>Person B’s interpretation</th>
              </tr>
            </thead>
            <tbody>
              {interpretationRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="doc-prose" style={{ marginTop: "1rem" }}>
          <h3 className="doc-h3">3. The deeper psychological lesson</h3>
          <p>Your perception is not necessarily reality. Your assumptions influence your behaviour. Changing your perspective can change your response. Sometimes you don’t need to change the situation; you need to understand it differently.</p>
          <h3 className="doc-h3">4. How this connects to Habit 5</h3>
          <p>Seek First to Understand, Then to Be Understood. Before judging another person’s behaviour, try to understand the world from their perspective. Imagine an employee at Softecki delivers poor-quality work. The first interpretation might be: “This employee doesn’t care about quality.” Before that judgment, investigate whether the requirements were understood, whether guidance was sufficient, whether expectations were clear, and whether constraints were hidden. You are not excusing poor performance. You are seeking understanding before judgment.</p>
          <h3 className="doc-h3">5. The principle to include in your Personal Constitution</h3>
          <blockquote className="constitution-principle">
            <p>I will never confuse my perception with absolute reality. I will question my assumptions, examine my interpretations, seek other perspectives and understand before judging. I will remain humble enough to accept that I may be seeing only part of the truth.</p>
          </blockquote>
          <p>Intelligence helps you interpret information. Wisdom helps you question whether your interpretation is correct.</p>
        </div>
      </section>

      <section className="report-section">
        <h2 className="doc-h2">Balance emotion and intellect</h2>
        <div className="doc-prose">
          <p>The illusion shows that two people can look at the same facts and still live inside different maps. The next skill is balance: holding the whole emotional view together with the intellectual view of reason. Emotional intelligence notices what a situation means in the heart. Logic measures, compares, calculates, and tests. Either view alone is incomplete. Wisdom is the balance between them.</p>
          <h3 className="doc-h3">Why emotion matters</h3>
          <p>Emotion is information about meaning. It tells a person what they believe is at stake. It shapes energy and the request for help. A heavy feeling may point to unseen constraints: fatigue, past failure, family pressure, or fear of wasting scarce resources. To dismiss emotion is to dismiss part of the territory.</p>
          <h3 className="doc-h3">Why intellect matters</h3>
          <p>Reason asks whether the picture in the heart can survive contact with reality. It tests assumptions, numbers, sequence, and risk. Logic protects love from wishful thinking, and it protects caution from becoming a closed door. IQ without emotional intelligence can be correct in a narrow way and still fail the relationship. EQ without intellectual honesty can be warm and still walk both people into a wrong map.</p>
          <h3 className="doc-h3">One situation, two complete views: cultivating tomatoes</h3>
          <p>One person proposes cultivating tomatoes. The facts can be listed: land, seed, labour, season, market, cash. Those facts do not finish the conversation. Each person still interprets the facts.</p>
        </div>
        <div className="dual-view-grid" style={{ margin: "1rem 0" }}>
          <article>
            <p className="philosophy-label">Psychological view · emotion</p>
            <h3>What the heart may see</h3>
            <p>Tomato cultivation can feel like hope: extra income, dignity from producing something real, or proof that the household can grow. Another person may feel the opposite meaning: more labour, another attempt that might fail, money leaving before any money returns. The same plants feel like additional weight, not opportunity.</p>
          </article>
          <article>
            <p className="philosophy-label">Intellectual view · reasoning</p>
            <h3>What logic may see</h3>
            <p>Reason can treat the crop as an opportunity: demand, margin, available land, and a path to more money if the numbers work. Reason can also treat it as unproductive: weak market, high input cost, or time stolen from a stronger activity. Emotion and intellect can appear on both sides.</p>
          </article>
        </div>
        <div className="interpretation-table-wrap">
          <table className="interpretation-table">
            <thead>
              <tr>
                <th>Same tomato business</th>
                <th>Person A’s map</th>
                <th>Person B’s map</th>
              </tr>
            </thead>
            <tbody>
              {tomatoRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="doc-prose" style={{ marginTop: "1rem" }}>
          <h3 className="doc-h3">When the two perspectives are not opened and synced</h3>
          <p>Issues begin when these perspectives stay private. Person A lives in the opportunity map. Person B lives in the extra-weight map. Each believes they are being practical. A simple request for help is then answered from the other person’s unopened map. The words are about tomatoes. The collision is between maps.</p>
          <h3 className="doc-h3">If someone does not support the idea, full potential is withheld</h3>
          <p>Support is the quality of attention. Productive questions — yield, buyers, labour, the smallest trial, what would make this stop feeling like extra weight — are a gift. They belong to intellect. They also require emotional permission. When that permission is missing, help stays thin and each person uses the result to confirm the map they never opened.</p>
          <h3 className="doc-h3">How to sync the two maps</h3>
          <ul className="doc-list">
            <li>Name the emotional map.</li>
            <li>Name the intellectual map.</li>
            <li>Ask for the other map before defending your own.</li>
            <li>Test both maps against the same facts.</li>
            <li>Decide together what support looks like. A synced decision can be yes or no.</li>
          </ul>
          <p>Balance means both the psychological view and the intellectual view are allowed to speak, and both are required to listen.</p>
          <blockquote className="constitution-principle">
            <p>I will not confuse my feeling with the whole truth, and I will not confuse my logic with the whole truth. I will open both the emotional meaning and the reasoned facts of a matter. Before I ask for help or answer a request, I will seek to understand the map the other person is using.</p>
          </blockquote>
        </div>
      </section>

      <section className="lab-panel">
        <h2>Open the pictures as you read</h2>
        <div className="lab-actions">
          <Link className="cover-cta" href="/understand/figure-one">
            Start with the first picture
          </Link>
          <Link href="/understand/compare">Compare</Link>
          <Link href="/understand/practice">Practice talk</Link>
        </div>
      </section>
    </div>
  );
}
