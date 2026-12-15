import { Link } from "react-router-dom";

export function Party() {
  return (
    <div className="card center stack narrow">
      <h1>Hard Hat Party</h1>
      <p className="muted">Party mode is under construction.</p>
      <Link className="btn btn-primary" to="/">
        Back home
      </Link>
    </div>
  );
}
