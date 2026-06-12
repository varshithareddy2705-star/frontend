import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="header">
      <h2>To-do</h2>

      <div>
        <Link to="/">Login</Link>
      </div>
    </div>
  );
}