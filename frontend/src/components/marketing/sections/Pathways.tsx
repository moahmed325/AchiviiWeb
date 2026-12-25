import React from 'react';
import { CERTIFIED_PATHWAYS } from '../../../lib/certifiedPresets';
import { Button } from '../Button';
import { GoalRail } from '../GoalRail';
import { Section, Eyebrow, HEADING } from '../Section';

/** Goals people could bring to Pro. Illustrations only, never presented as other people's plans. */
const OWN_GOAL_EXAMPLES = [
  'Swim 1 km without stopping',
  'Pass my driving theory test',
  'Learn the basics of Python',
  'Sketch a portrait from life',
];

/** The case for a goal of your own (ND-36: everyone starts by typing it): a still picture of the goal box with examples, so a visitor imagines theirs. */
const OwnGoal: React.FC = () => (
  <div className="relative isolate mt-16 grid items-center overflow-hidden gap-10 rounded-panel border border-border-strong bg-surface p-7 sm:p-10 sm:pl-24 lg:grid-cols-12 lg:pl-32 lg:gap-12">
    <div aria-hidden="true" className="landing-art landing-art-vine" />
    <div className="lg:col-span-6">
      <p className="text-small text-achievement-hover">Your own goal</p>
      <h3 className="mt-3 text-balance text-h2 text-text">Or bring your own goal.</h3>
      <p className="mt-4 max-w-[30rem] text-body-lg text-text-secondary">
        Describe anything you want to get good at. Achivii asks a few questions, then builds a 90-day plan around it,
        with one step a day sized to your time and a weekly review that keeps it on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <Button size="lg" variant="gold" withArrow href="#top" data-start-goal="" className="self-start">
          Type my goal
        </Button>
        <p className="text-small text-text-secondary">30 days free, then $9 a month</p>
      </div>
    </div>

    <figure className="lg:col-span-6">
      <div aria-hidden="true" className="rounded-card border border-border-strong bg-background p-5 sm:p-6">
        <p className="text-small text-text-secondary">What do you want to get good at?</p>
        <p className="mt-3 border-b border-border-control pb-3 text-h3 text-text">
          {OWN_GOAL_EXAMPLES[0]}
          <span className="ml-1 inline-block h-[1.1em] w-px translate-y-[0.15em] bg-achievement" />
        </p>
      </div>
      <figcaption className="mt-5">
        <p className="text-small text-text-secondary">For example</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {OWN_GOAL_EXAMPLES.slice(1).map((example) => (
            <li key={example} className="rounded-full border border-border px-3 py-1.5 text-small text-text-secondary">
              {example}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  </div>
);

export const Pathways: React.FC = () => (
  <Section id="goals" labelledBy="goals-title">
    <Eyebrow>Skills</Eyebrow>
    <h2 id="goals-title" className={`mt-4 ${HEADING}`}>
      What do you want to get good at?
    </h2>
    <p className="mt-4 max-w-[36rem] text-body-lg text-text-secondary">
      {CERTIFIED_PATHWAYS.length} guided skills, each a 90-day plan. Start one as your first plan, or with Pro add the
      next one to your timeline.
    </p>

    <GoalRail />

    <OwnGoal />
  </Section>
);
