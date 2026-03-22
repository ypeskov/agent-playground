import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GuessInput from '@/components/GuessInput';

describe('GuessInput', () => {
  const defaultProps = {
    onGuess: vi.fn(),
    disabled: false,
    minNumber: 1,
    maxNumber: 100,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders input and button', () => {
    render(<GuessInput {...defaultProps} />);
    expect(screen.getByLabelText('Your guess')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Guess' })).toBeInTheDocument();
  });

  it('submits a valid guess via button click', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    await user.type(screen.getByLabelText('Your guess'), '42');
    await user.click(screen.getByRole('button', { name: 'Guess' }));

    expect(defaultProps.onGuess).toHaveBeenCalledWith(42);
  });

  it('submits a valid guess via Enter key', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    await user.type(screen.getByLabelText('Your guess'), '42{enter}');

    expect(defaultProps.onGuess).toHaveBeenCalledWith(42);
  });

  it('clears input after successful submission', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    const input = screen.getByLabelText('Your guess');
    await user.type(input, '42{enter}');

    expect(input).toHaveValue(null);
  });

  it('does not submit empty input', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'Guess' }));

    expect(defaultProps.onGuess).not.toHaveBeenCalled();
  });

  it('does not submit a number below minimum', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    await user.type(screen.getByLabelText('Your guess'), '0{enter}');

    expect(defaultProps.onGuess).not.toHaveBeenCalled();
  });

  it('does not submit a number above maximum', async () => {
    const user = userEvent.setup();
    render(<GuessInput {...defaultProps} />);

    await user.type(screen.getByLabelText('Your guess'), '101{enter}');

    expect(defaultProps.onGuess).not.toHaveBeenCalled();
  });

  it('disables input and button when disabled prop is true', () => {
    render(<GuessInput {...defaultProps} disabled={true} />);
    expect(screen.getByLabelText('Your guess')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Guess' })).toBeDisabled();
  });
});
