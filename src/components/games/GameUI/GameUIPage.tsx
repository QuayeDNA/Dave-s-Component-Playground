import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { DemoErrorBoundary } from './DemoErrorBoundary';
import { GameLabShell } from './GameLabShell';
import { PixelRpgDemo } from './demos/PixelRpg/PixelRpgDemo';
import { RacingDemo } from './demos/Racing/RacingDemo';
import { SurvivalPackDemo } from './demos/SurvivalPack/SurvivalPackDemo';
import { TacticalShooterDemo } from './demos/TacticalShooter/TacticalShooterDemo';
import './gameui.css';
import './exhibition.css';

type ExhibitId = 'pixel-rpg' | 'abode-backpack' | 'wardline' | 'apex-dash';

const EXHIBITS: {
  id: ExhibitId;
  number: string;
  title: string;
  genre: string;
  premise: string;
  interaction: string;
  designNote: string;
  accent: string;
  layout: string;
  Demo: React.ComponentType;
}[] = [
  {
    id: 'pixel-rpg',
    number: '01',
    title: 'Slime Road',
    genre: 'TURN-BASED RPG',
    premise: 'A battle screen built around anticipation. The player reads the enemy, weighs the cost, then commits to a command.',
    interaction: 'Choose a command. Watch enemy intent. Manage HP, MP and items across successive encounters.',
    designNote: 'The menu is the main instrument. It should be readable at a glance, with costs and consequences visible before a choice is made.',
    accent: 'var(--t-world-violet)',
    layout: 'exhibit--battle',
    Demo: PixelRpgDemo,
  },
  {
    id: 'abode-backpack',
    number: '02',
    title: 'Abɔde Backpack',
    genre: 'DIEGETIC SURVIVAL',
    premise: 'An inventory that behaves like equipment. Every object has a place, a weight and a practical consequence.',
    interaction: 'Select or drag an item into the pack. Balance the load, check essentials and activate usable equipment.',
    designNote: 'The interface borrows its structure from the physical object. The player should understand the pack by handling it, not by reading a dashboard.',
    accent: 'var(--t-world-gold)',
    layout: 'exhibit--fieldkit',
    Demo: SurvivalPackDemo,
  },
  {
    id: 'wardline',
    number: '03',
    title: 'Wardline',
    genre: 'TACTICAL SHOOTER',
    premise: 'A combat HUD where attention is scarce. Threat, ammunition and survivability compete for the player’s focus.',
    interaction: 'Aim across the scene, fire at hostiles, interrupt an incoming shot and reload when the magazine runs dry.',
    designNote: 'Information is prioritised by urgency. The scene stays dominant; the HUD only becomes loud when the player needs it.',
    accent: 'var(--t-world-green)',
    layout: 'exhibit--tactical',
    Demo: TacticalShooterDemo,
  },
  {
    id: 'apex-dash',
    number: '04',
    title: 'Apex Dash',
    genre: 'ARCADE RACING',
    premise: 'A cockpit organised around momentum. Speed, revs and boost should be understood without taking your eyes off the road.',
    interaction: 'Hold the throttle, brake to control speed and spend boost on the straights. Complete three laps.',
    designNote: 'The primary readout is oversized and immediate. Secondary telemetry stays peripheral until the race is over.',
    accent: 'var(--t-world-pink)',
    layout: 'exhibit--cockpit',
    Demo: RacingDemo,
  },
];

const GameUIPage: React.FC = () => {
  const [resetKeys, setResetKeys] = useState<Record<string, number>>({});
  const reset = (id: ExhibitId) => setResetKeys((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));

  return (
    <GameLabShell
      eyebrow="INTERACTIVE STUDIES · 04 SYSTEMS"
      title="GAME INTERFACES"
      subtitle="Four different games. Four different ways to make information playable."
      accent="var(--t-world-violet)"
    >
      <section className="ui-exhibition-intro" aria-label="About this collection">
        <p className="ui-intro-copy">
          A game interface is more than a layer on top of the action. It teaches, warns,
          rewards and gives the player a way to act. These experiments start with the
          needs of each game, then let the visual language follow.
        </p>
        <nav className="ui-exhibit-nav" aria-label="Jump to an interface study">
          {EXHIBITS.map((exhibit) => (
            <a key={exhibit.id} href={`#${exhibit.id}`} style={{ '--exhibit-accent': exhibit.accent } as React.CSSProperties}>
              <span>{exhibit.number}</span>{exhibit.title}
            </a>
          ))}
        </nav>
      </section>

      <div className="ui-exhibits">
        {EXHIBITS.map(({ Demo, ...exhibit }) => {
          const resetKey = resetKeys[exhibit.id] ?? 0;
          return (
            <section
              id={exhibit.id}
              key={exhibit.id}
              className={`ui-exhibit ${exhibit.layout}`}
              style={{ '--exhibit-accent': exhibit.accent } as React.CSSProperties}
              aria-labelledby={`${exhibit.id}-title`}
            >
              <div className="ui-exhibit-heading">
                <div className="ui-exhibit-heading-main">
                  <span className="ui-exhibit-number">{exhibit.number}</span>
                  <div>
                    <p className="ui-exhibit-genre">{exhibit.genre}</p>
                    <h2 id={`${exhibit.id}-title`}>{exhibit.title}</h2>
                  </div>
                </div>
                <p className="ui-exhibit-premise">{exhibit.premise}</p>
              </div>

              <div className="ui-exhibit-stage">
                <DemoErrorBoundary key={`${exhibit.id}-${resetKey}`} title={exhibit.title} accent={exhibit.accent}>
                  <Demo key={resetKey} />
                </DemoErrorBoundary>
                <button className="ui-reset" type="button" onClick={() => reset(exhibit.id)} aria-label={`Reset ${exhibit.title} demo`}>
                  <RotateCcw size={13} aria-hidden="true" /> Reset
                </button>
              </div>

              <div className="ui-exhibit-foot">
                <div>
                  <span className="ui-foot-label">TRY IT</span>
                  <p>{exhibit.interaction}</p>
                </div>
                <div>
                  <span className="ui-foot-label">DESIGN INTENT</span>
                  <p>{exhibit.designNote}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="ui-design-archive" aria-labelledby="ui-archive-title">
        <div className="ui-archive-heading">
          <p className="ui-foot-label">BEHIND THE INTERFACE</p>
          <h2 id="ui-archive-title">The details matter.</h2>
          <p>Each experiment is built from a different set of player needs. These are the questions that shape the work.</p>
        </div>
        <div className="ui-archive-list">
          <article><span>01</span><div><h3>Hierarchy</h3><p>What must the player notice first? What can wait until they ask for it?</p></div></article>
          <article><span>02</span><div><h3>Interaction</h3><p>What changes when something is selected, moved, used, aimed at or held?</p></div></article>
          <article><span>03</span><div><h3>Feedback</h3><p>How does the interface confirm an action, communicate a cost or signal a mistake?</p></div></article>
          <article><span>04</span><div><h3>Context</h3><p>Should the interface feel like part of the world, or stay out of the player's way?</p></div></article>
        </div>
      </section>

      <div className="ui-exhibition-end">
        <p>THE WORK IS IN THE WAY IT FEELS TO PLAY.</p>
        <Link to="/games">Back to games <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>
    </GameLabShell>
  );
};

export default GameUIPage;
