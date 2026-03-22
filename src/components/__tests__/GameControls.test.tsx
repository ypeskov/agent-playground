import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GameControls from '@/components/GameControls';

describe('GameControls', () => {
  it('shows "New Game" button when playing', () => {
    render(<GameControls status="playing" onReset={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'New Game' })).toBeInTheDocument();
  });

  it('shows "Play Again" button when won', () => {
    render(<GameControls status="won" onReset={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Play Again' })).toBeInTheDocument();
  });

  it('calls onReset when button is clicked', async () => {
    const onReset = vi.fn();
    const user = userEvent.setup();
    render(<GameControls status="playing" onReset={onReset} />);

    await user.click(screen.getByRole('button', { name: 'New Game' }));

    expect(onReset).toHaveBeenCalledOnce();
  });
});
