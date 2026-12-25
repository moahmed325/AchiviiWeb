import React, { useEffect } from 'react';
import { usePathwayLaunch } from '../../pathways/launch';
import { GoalStartForm } from '../../onboarding/GoalStartForm';
import { Eyebrow } from '../Section';
import { GoalPreview } from '../GoalPreview';

export const GOAL_START_INPUT_ID = 'goal-start';

/**
 * The landing page's Start links (`<a href="#top" data-start-goal>`) bring the visitor to the goal field and put the
 * cursor in it, so pressing Start always does something, also when the page is already at the top. Without script
 * they still scroll to #top.
 */
function useStartLinksFocusGoal() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[data-start-goal]') : null;
      const input = link ? document.getElementById(GOAL_START_INPUT_ID) : null;
      if (!link || !(input instanceof HTMLInputElement)) return;
      event.preventDefault();
      const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('top')?.scrollIntoView?.({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      input.focus({ preventScroll: true });
      if (window.location.hash !== '#top') window.history.replaceState(window.history.state, '', '#top');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

/** ND-36: the landing page asks one question first. Enter opens onboarding on its first page, no account needed. */
export const Hero: React.FC = () => {
  const { startTypedGoal } = usePathwayLaunch();
  useStartLinksFocusGoal();
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-background px-gutter pb-20 pt-28 sm:pb-28 sm:pt-40"
    >
      <div aria-hidden="true" className="landing-art landing-art-stairs" />
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>Your next 90 days</Eyebrow>
            <h1 id="hero-title" className="mt-5 max-w-[14ch] text-balance text-h1 text-text">
              What do you want to achieve?
            </h1>
            <p className="mt-6 max-w-[32rem] text-body-lg text-text-secondary">
              Say it in your own words. Answer a few quick questions and get a 90-day plan built around your week: one
              step a day, sized to the time you have.
            </p>
            <GoalStartForm className="mt-10 max-w-[36rem]" inputId={GOAL_START_INPUT_ID} onStart={startTypedGoal} />
            <p className="mt-6 text-small text-text-secondary">No account needed to start · 30 days free</p>
          </div>

          <GoalPreview className="mx-auto w-full max-w-[440px] lg:col-span-5" />
        </div>
      </div>
    </section>
  );
};
