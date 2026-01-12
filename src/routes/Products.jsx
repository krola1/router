import { Link } from "react-router-dom";
import { produkter } from "../data/produkter";

export default function Products() {
  return (
    <div style={{ border: "solid white" }}>
      <h1>Our products</h1>
      <ul>
        {produkter.map((produkt) => (
          <li>
            <Link to={`/products/${produkt.id}`}>{produkt.navn}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
