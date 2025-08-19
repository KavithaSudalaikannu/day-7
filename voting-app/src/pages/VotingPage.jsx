import { useVoting } from "../context/VotingContext.jsx";
import { Link } from "react-router-dom";

export default function VotingPage() {
  const { candidates, votes, vote, leadingLabel } = useVoting();

  return (
    <div className="container">
      <h1>Voting Page</h1>

      <div className="grid">
        {candidates.map(c => (
          <div className="card" key={c}>
            <h2>Candidate {c}</h2>
            <p className="count">Votes: {votes[c]}</p>
            <button className="btn" onClick={() => vote(c)}>Vote</button>
          </div>
        ))}
      </div>

      <div className="leading">
        <strong>Leading Candidate:</strong> {leadingLabel}
      </div>

      <div className="links">
        <Link to="/results">Go to Results →</Link>
      </div>
    </div>
  );
}
