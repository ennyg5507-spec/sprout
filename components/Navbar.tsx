export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        borderBottom: "1px solid #eee",
      }}
    >
      <strong>Sprout 🌱</strong>

      <div style={{ display: "flex", gap: "15px" }}>
        <a href="/">Home</a>
        <a href="/add-product">Add Product</a>
      </div>
    </nav>
  );
}