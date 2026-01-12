import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div style={{ border: "solid green" }}>
      <nav>
        <Link to="/"> Home </Link>
        <Link to="/about"> About </Link>
        <Link to="/products"> Products </Link>
      </nav>
    </div>
  );
}
