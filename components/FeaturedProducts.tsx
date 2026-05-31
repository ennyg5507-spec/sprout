import { products, type Product } from "../lib/products";

export default function FeaturedProducts() {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Featured Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          marginTop: "15px",
        }}
      >
        {products.map((p: Product) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <small>{p.location}</small>
          </div>
        ))}
      </div>
    </div>
  );
}