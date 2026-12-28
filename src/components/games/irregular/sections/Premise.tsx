import type { CSSProperties } from 'react';
import {
  CENTRAL_QUESTION,
  CENTRAL_QUESTION_BODY,
  EMOTIONAL_ARC,
  PREMISE_BLOCKS,
  STORY_PILLARS,
  THEMATIC_CORE,
} from '../irregularData';

export function Premise() {
  return (
    <section id="premise" className="ir-chapter" aria-labelledby="premise-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="premise-title" className="ir-chapter__title">
            The premise
          </h2>
          <p className="ir-chapter__deck">
            A journey that begins as a rescue mission and becomes a confrontation with the
            foundations of identity, belonging, and order.
          </p>
        </header>

        <div className="ir-premise__lead">
          <blockquote className="ir-premise__question">
            <p>{CENTRAL_QUESTION}</p>
          </blockquote>
          <p className="ir-premise__answer">{CENTRAL_QUESTION_BODY}</p>
        </div>

        <div className="ir-premise__grid">
          <div className="ir-premise__prose">
            {PREMISE_BLOCKS.map((block) => (
              <article key={block.heading} className="ir-premise__block">
                <h3>{block.heading}</h3>
                <p>{block.body}</p>
              </article>
            ))}
          </div>
          <aside className="ir-premise__aside">
            <div className="ir-callout ir-callout--blue">
              <h3 className="ir-callout__title">Thematic core</h3>
              <p className="ir-callout__quote">{THEMATIC_CORE}</p>
            </div>
          </aside>
        </div>

        <div className="ir-premise__pillars">
          <h3 className="ir-subhead">Story pillars</h3>
          <ul className="ir-pillars">
            {STORY_PILLARS.map((pillar) => (
              <li key={pillar.title} className="ir-pillar">
                <h4>{pillar.title}</h4>
                <p>{pillar.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="ir-premise__arc">
          <h3 className="ir-subhead">Emotional progression</h3>
          <ol className="ir-arc">
            {EMOTIONAL_ARC.map((item) => (
              <li
                key={item.act}
                className="ir-arc__item"
                style={{ '--arc-color': item.color } as CSSProperties}
              >
                <span className="ir-arc__act">{item.act}</span>
                <span className="ir-arc__stage">{item.stage}</span>
                <span className="ir-arc__name">{item.name}</span>
                <p className="ir-arc__desc">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
