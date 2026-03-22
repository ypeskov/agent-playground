import { render, screen } from '@testing-library/react';
import GuessList from '@/components/GuessList';
import type { Guess } from '@/types/game';

describe('GuessList', () => {
  it('renders nothing when there are no guesses', () => {
    const { container } = render(<GuessList guesses={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders guesses in reverse chronological order', () => {
    const guesses: Guess[] = [
      { value: 25, feedback: 'too-low' },
      { value: 75, feedback: 'too-high' },
      { value: 50, feedback: 'correct' },
    ];

    render(<GuessList guesses={guesses} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);

    expect(items[0]).toHaveTextContent('50');
    expect(items[0]).toHaveTextContent('Correct!');
    expect(items[1]).toHaveTextContent('75');
    expect(items[1]).toHaveTextContent('Too high');
    expect(items[2]).toHaveTextContent('25');
    expect(items[2]).toHaveTextContent('Too low');
  });

  it('shows the title "Guess History"', () => {
    const guesses: Guess[] = [{ value: 42, feedback: 'too-low' }];
    render(<GuessList guesses={guesses} />);
    expect(screen.getByText('Guess History')).toBeInTheDocument();
  });

  it('displays guess numbers (#1, #2, etc.)', () => {
    const guesses: Guess[] = [
      { value: 25, feedback: 'too-low' },
      { value: 75, feedback: 'too-high' },
    ];

    render(<GuessList guesses={guesses} />);

    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('#2');
    expect(items[1]).toHaveTextContent('#1');
  });

  it('applies correct CSS class for feedback type', () => {
    const guesses: Guess[] = [
      { value: 25, feedback: 'too-low' },
      { value: 75, feedback: 'too-high' },
      { value: 50, feedback: 'correct' },
    ];

    render(<GuessList guesses={guesses} />);

    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveClass('guess-list__item--correct');
    expect(items[1]).toHaveClass('guess-list__item--too-high');
    expect(items[2]).toHaveClass('guess-list__item--too-low');
  });
});
