import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">Dev@Deakin</Link>

      <form className="d-flex mx-3">
        <input className="form-control me-2" type="search" placeholder="Search articles..." />
        <button className="btn btn-outline-light" type="submit">Search</button>
      </form>

      <div className="ms-auto">
        <button className="btn btn-primary me-2">Login</button>
        <button className="btn btn-success">Post</button>
      </div>
    </header>
  );
}
