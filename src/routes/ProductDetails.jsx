import { useLoaderData } from "react-router-dom";

export default function ProductDetails() {
  const produkt = useLoaderData();

  return (
    <div style={{ border: "solid white" }}>
      <h1>{produkt.navn}</h1>
      <p>info</p>
    </div>
  );
}
