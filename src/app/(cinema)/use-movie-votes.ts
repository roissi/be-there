import { useEffect, useState } from 'react';

type Vote = {
  movie_id: number;
  upvotes: number;
  downvotes: number;
};

export function useMovieVotes(year: number) {
  const key = `votedMovies_${year}_v2`;
  const [votes, setVotes] = useState<Vote[]>([]);
  const [votedMovies, setVotedMovies] = useState<number[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>(
    'loading'
  );
  const [pending, setPending] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setStatus('loading');
      try {
        const stored = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(stored)) setVotedMovies(stored);
      } catch {
        // Storage can be disabled independently of the vote service.
      }
      try {
        const response = await fetch(`/api/votes?year=${year}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Votes indisponibles');
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('Réponse invalide');
        if (controller.signal.aborted) return;
        setVotes(rows);
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) setStatus('unavailable');
      }
    }
    load();
    return () => controller.abort();
  }, [year, key, attempt]);

  async function handleVote(movieId: number, type: 'up' | 'down') {
    if (pending || status !== 'ready' || votedMovies.includes(movieId)) return;
    setPending(true);
    try {
      const response = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index: movieId, type, year }),
      });
      if (!response.ok) throw new Error('Vote indisponible');
      const updated = [...votedMovies, movieId];
      setVotedMovies(updated);
      const current = votes.find((v) => v.movie_id === movieId);
      setVotes([
        ...votes.filter((v) => v.movie_id !== movieId),
        {
          movie_id: movieId,
          upvotes: (current?.upvotes ?? 0) + Number(type === 'up'),
          downvotes: (current?.downvotes ?? 0) + Number(type === 'down'),
        },
      ]);
      try {
        localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        // The vote was saved remotely; keep the local state for this session.
      }
    } catch {
      setStatus('unavailable');
    } finally {
      setPending(false);
    }
  }

  return {
    votes,
    votedMovies,
    status,
    pending,
    handleVote,
    retry: () => setAttempt((n) => n + 1),
  };
}
