import { useVoting } from "../context/VotingContext.jsx";
import { Link } from "react-router-dom";

export default function ResultsPage() {
  const { votes, totalVotes, leadingLabel } = useVoting();

  return (
    <div className="container">
      <h1>Results</h1>

      <ul className="results">
        {Object.entries(votes).map(([c, v]) => (
          <li key={c}>Candidate {c}: {v} vote{v !== 1 ? "s" : ""}</li>
        ))}
      </ul>

      <p className="total"><strong>Total Votes:</strong> {totalVotes}</p>
      <p className="leading"><strong>Leading Candidate:</strong> {leadingLabel}</p>

      <div className="links">
        <Link to="/">← Back to Voting</Link>
      </div>
    </div>
  );
}
