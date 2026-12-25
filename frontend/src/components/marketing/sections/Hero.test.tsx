import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const startTypedGoal = vi.fn();
vi.mock('../../pathways/launch', () => ({ usePathwayLaunch: () => ({ startTypedGoal }) }));

const { Hero } = await import('./Hero');

const renderHero = () =>
  render(
    <MemoryRouter>
      <a href="#top" data-start-goal="">
        Start
      </a>
      <a href="#top">Achivii, back to top</a>
      <Hero />
    </MemoryRouter>,
  );

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('Hero: Start links', () => {
  it('puts the cursor in the goal field when a Start link is pressed', async () => {
    renderHero();
    const field = screen.getByRole('textbox', { name: 'What do you want to achieve?' });
    expect(field).not.toHaveFocus();

    await userEvent.click(screen.getByRole('link', { name: 'Start' }));

    expect(field).toHaveFocus();
    expect(window.location.hash).toBe('#top');
  });

  it('leaves other links to #top alone', async () => {
    renderHero();
    await userEvent.click(screen.getByRole('link', { name: 'Achivii, back to top' }));
    expect(screen.getByRole('textbox', { name: 'What do you want to achieve?' })).not.toHaveFocus();
  });

  it('starts the plan from the typed goal', async () => {
    renderHero();
    await userEvent.type(screen.getByRole('textbox', { name: 'What do you want to achieve?' }), 'Learn to swim{Enter}');
    expect(startTypedGoal).toHaveBeenCalledWith('Learn to swim');
  });
});
