import { createContext, useContext, useMemo, useState } from "react";

const VotingContext = createContext(null);

export function VotingProvider({ children }) {
  // Candidates can be changed here (e.g., ["A", "B", "C", "D"])
  const candidates = ["A", "B", "C"];
  const initialVotes = Object.fromEntries(candidates.map(c => [c, 0]));

  const [votes, setVotes] = useState(initialVotes);

  const vote = (candidate) => {
    setVotes(prev => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  const totalVotes = useMemo(
    () => Object.values(votes).reduce((a, b) => a + b, 0),
    [votes]
  );

  // Compute leaders (handles ties)
  const { leaders, leadingLabel } = useMemo(() => {
    const max = Math.max(...Object.values(votes));
    const ls = Object.keys(votes).filter(c => votes[c] === max);
    const label =
      max === 0
        ? "No votes yet"
        : ls.length === 1
          ? `Candidate ${ls[0]}`
          : `Tie: ${ls.map(c => `Candidate ${c}`).join(" & ")}`;
    return { leaders: ls, leadingLabel: label };
  }, [votes]);

  const value = { candidates, votes, vote, totalVotes, leaders, leadingLabel };
  return <VotingContext.Provider value={value}>{children}</VotingContext.Provider>;
}

export function useVoting() {
  const ctx = useContext(VotingContext);
  if (!ctx) throw new Error("useVoting must be used within VotingProvider");
  return ctx;
}
