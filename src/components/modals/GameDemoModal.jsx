import React, { useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import ModalWrapper from './ModalWrapper';

const BEST_SCORE_KEY = 'saif_arcade_best_v1';
const MAX_ATTEMPTS = 5;

export default function GameDemoModal({ onClose }) {
  const [secretNum, setSecretNum] = useState(() => Math.floor(Math.random() * 20) + 1);
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [guessInput, setGuessInput] = useState('');
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [gameFeedback, setGameFeedback] = useState(`Attempts left: ${MAX_ATTEMPTS}`);
  const [bestScore, setBestScore] = useState(() => {
    try {
      const saved = parseInt(localStorage.getItem(BEST_SCORE_KEY) || '', 10);
      return isNaN(saved) ? null : saved;
    } catch {
      return null;
    }
  });

  const isGameOver = status !== 'playing';

  const handleGuessSubmit = (e) => {
    e.preventDefault();
    if (isGameOver) return;

    const val = parseInt(guessInput, 10);
    if (!val || val < 1 || val > 20) {
      setGameFeedback('Enter a valid number between 1 and 20.');
      return;
    }

    const nextAttempts = attemptsLeft - 1;
    const attemptsUsed = MAX_ATTEMPTS - nextAttempts;
    setAttemptsLeft(nextAttempts);
    setGuessInput('');

    if (val === secretNum) {
      setHistory((prev) => [...prev, { val, hint: 'match' }]);
      setStatus('won');
      const score = (nextAttempts + 1) * 20;
      setGameFeedback(`Correct! Found ${secretNum} in ${attemptsUsed} tries (Score: ${score}).`);
      if (bestScore === null || score > bestScore) {
        setBestScore(score);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(score));
        } catch {
          // Ignore storage errors
        }
      }
    } else if (nextAttempts <= 0) {
      setHistory((prev) => [...prev, { val, hint: val < secretNum ? 'low' : 'high' }]);
      setStatus('lost');
      setGameFeedback(`Game Over! The secret number was ${secretNum}.`);
    } else if (val < secretNum) {
      setHistory((prev) => [...prev, { val, hint: 'low' }]);
      setGameFeedback(`Too low! Attempts left: ${nextAttempts}`);
    } else {
      setHistory((prev) => [...prev, { val, hint: 'high' }]);
      setGameFeedback(`Too high! Attempts left: ${nextAttempts}`);
    }
  };

  const resetGame = () => {
    setSecretNum(Math.floor(Math.random() * 20) + 1);
    setAttemptsLeft(MAX_ATTEMPTS);
    setGuessInput('');
    setHistory([]);
    setStatus('playing');
    setGameFeedback(`Attempts left: ${MAX_ATTEMPTS}`);
  };

  return (
    <ModalWrapper
      onClose={onClose}
      maxWidth="max-w-md"
      accentShadow="shadow-[6px_6px_0px_#10B981]"
    >
      <div className="space-y-1 pr-10">
        <span className="inline-block px-2 py-0.5 rounded bg-[#D1FAE5] text-[#047857] text-[10px] font-mono font-bold">
          MINI GAME DEMO
        </span>
        <h3 className="text-lg sm:text-xl font-black text-[#14171F]">
          Number Guess Challenge
        </h3>
      </div>

      <div className="flex items-center justify-between text-xs font-mono px-3 py-2 rounded-lg bg-[#F6F5F0] border border-[#14171F]/20">
        <span>Tries Left: <strong>{attemptsLeft}/{MAX_ATTEMPTS}</strong></span>
        <span className="inline-flex items-center gap-1 text-[#047857] font-bold">
          <Trophy className="w-3.5 h-3.5" /> Best: {bestScore ?? '—'}
        </span>
      </div>

      <form
        onSubmit={handleGuessSubmit}
        className="p-4 sm:p-5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-center space-y-3.5"
      >
        <p className="text-xs font-medium text-[#14171F]/80">
          Guess the secret number between <strong>1</strong> and <strong>20</strong>!
        </p>
        <input
          type="number"
          min="1"
          max="20"
          disabled={isGameOver}
          value={guessInput}
          onChange={(e) => setGuessInput(e.target.value)}
          placeholder="Enter (1-20)"
          className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#14171F] text-center font-mono font-bold text-lg text-[#14171F] focus:outline-none focus:border-[#2563EB] disabled:opacity-50"
        />
        {!isGameOver ? (
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#14171F] font-black text-xs sm:text-sm neo-btn cursor-pointer"
          >
            Submit Guess
          </button>
        ) : (
          <button
            type="button"
            onClick={resetGame}
            className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs sm:text-sm neo-btn inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        )}

        <p
          className={`text-xs font-mono font-bold ${
            status === 'won'
              ? 'text-[#047857]'
              : status === 'lost'
              ? 'text-[#E85D3F]'
              : 'text-[#14171F]'
          }`}
        >
          {gameFeedback}
        </p>

        {history.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {history.map((g, idx) => (
              <span
                key={`${g.val}-${idx}`}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border border-[#14171F]/30 ${
                  g.hint === 'match'
                    ? 'bg-[#D1FAE5] text-[#047857]'
                    : g.hint === 'low'
                    ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                    : 'bg-[#FDECE8] text-[#E85D3F]'
                }`}
              >
                {g.val} {g.hint === 'low' ? '↑' : g.hint === 'high' ? '↓' : '✓'}
              </span>
            ))}
          </div>
        )}
      </form>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={resetGame}
          className="text-xs font-mono font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Reset Game
        </button>
      </div>
    </ModalWrapper>
  );
}
