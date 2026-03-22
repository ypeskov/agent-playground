import { render, screen } from '@testing-library/react';
import GameStatus from '@/components/GameStatus';

describe('GameStatus', () => {
  it('shows range hint when playing', () => {
    render(<GameStatus status="playing" attemptsCount={0} minNumber={1} maxNumber={100} />);
    expect(screen.getByText(/Guess a number between/)).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('displays attempts count', () => {
    render(<GameStatus status="playing" attemptsCount={5} minNumber={1} maxNumber={100} />);
    expect(screen.getByTestId('attempts-count')).toHaveTextContent('5');
  });

  it('shows congratulations banner when won', () => {
    render(<GameStatus status="won" attemptsCount={3} minNumber={1} maxNumber={100} />);
    expect(screen.getByText(/Congratulations/)).toBeInTheDocument();
    expect(screen.getByText(/guessed the number in/)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('3');
  });

  it('shows singular "attempt" for 1 guess', () => {
    render(<GameStatus status="won" attemptsCount={1} minNumber={1} maxNumber={100} />);
    expect(screen.getByText(/attempt!/)).toBeInTheDocument();
  });

  it('does not show range hint when won', () => {
    render(<GameStatus status="won" attemptsCount={3} minNumber={1} maxNumber={100} />);
    expect(screen.queryByText(/Guess a number between/)).not.toBeInTheDocument();
  });
});
