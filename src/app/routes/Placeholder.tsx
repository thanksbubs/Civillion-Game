import { Link } from "react-router-dom";

export function Leaderboards() {
  return (
    <div className="card center stack narrow">
      <h1>Leaderboards</h1>
      <p className="muted">Daily, all-time and streak leaderboards, plus private groups, open when online accounts launch.</p>
      <Link className="btn btn-primary" to="/">
        Back home
      </Link>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="card center stack narrow">
      <h1>Nothing built here yet</h1>
      <p className="muted">That page doesn’t exist.</p>
      <Link className="btn btn-primary" to="/">
        Back home
      </Link>
    </div>
  );
}
