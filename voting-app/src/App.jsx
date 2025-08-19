import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { VotingProvider } from "./context/VotingContext.jsx";
import VotingPage from "./pages/VotingPage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";

export default function App() {
  return (
    <VotingProvider>
      <Router>
        <nav className="nav">
          <Link to="/">Voting</Link>
          <Link to="/results">Results</Link>
        </nav>
        <Routes>
          <Route path="/" element={<VotingPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
    </VotingProvider>
  );
}
