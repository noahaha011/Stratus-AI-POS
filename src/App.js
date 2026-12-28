import React, { useMemo, useState } from "react";

const SAMPLE_PRODUCTS = [
  { id: "espresso", name: "Espresso", category: "Coffee", price: 120 },
  { id: "latte", name: "Iced Latte", category: "Coffee", price: 165 },
  { id: "matcha", name: "Matcha Cream", category: "Tea", price: 180 },
  { id: "croissant", name: "Butter Croissant", category: "Pastry", price: 110 },
  { id: "sandwich", name: "Chicken Pesto Panini", category: "Food", price: 240 },
  { id: "cookie", name: "Sea Salt Cookie", category: "Pastry", price: 85 },
];

const TAX_RATE = 0.12;

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SAMPLE_PRODUCTS;
    return SAMPLE_PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [search]);

  const addToCart = (product) => {
    setMessage("");
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const hasCoffee = cart.some((item) => item.category === "Coffee");
  const hasPastry = cart.some((item) => item.category === "Pastry");
  const aiSuggestion = hasCoffee && !hasPastry ? "Stratus AI Tip: Add a Butter Croissant (PHP 110) — popular pairing with coffee." : "";

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setMessage(`Order completed — Total: PHP ${total.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", minHeight: "100vh", gap: "16px", padding: "16px", boxSizing: "border-box" }}>
      <main style={{ background: "#ffffff", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "22px" }}>Stratus AI POS</h1>
            <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#6b7280" }}>Fast checkout with smart pairing suggestions</p>
          </div>
          <input
            type="text"
            placeholder="Search menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #d1d5db", width: "200px" }}
          />
        </header>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              style={{ textAlign: "left", padding: "14px", borderRadius: "10px", border: "1px solid #e5e7eb", background: "#f9fafb", cursor: "pointer" }}
            >
              <div style={{ fontSize: "11px", color: "#6b7280", textTransform: "uppercase" }}>{product.category}</div>
              <div style={{ fontWeight: 600, margin: "4px 0" }}>{product.name}</div>
              <div style={{ color: "#2563eb", fontWeight: 600 }}>PHP {product.price.toFixed(2)}</div>
            </button>
          ))}
        </div>
      </main>

      <aside style={{ background: "#ffffff", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: "18px" }}>Current Order</h2>
        {aiSuggestion && (
          <div style={{ background: "#eff6ff", color: "#1d4ed8", padding: "10px", borderRadius: "8px", fontSize: "13px", marginBottom: "12px" }}>
            {aiSuggestion}
          </div>
        )}
        <div style={{ flex: 1 }}>
          {cart.length === 0 ? (
            <p style={{ color: "#9ca3af", fontSize: "14px" }}>No items added yet.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f3f4f6" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>{item.name}</div>
                  <div style={{ fontSize: "12px", color: "#6b7280" }}>PHP {item.price.toFixed(2)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button onClick={() => updateQty(item.id, -1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "12px", marginTop: "12px", fontSize: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span>Subtotal</span>
            <span>PHP {subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <span>VAT (12%)</span>
            <span>PHP {tax.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "16px", marginBottom: "12px" }}>
            <span>Total</span>
            <span>PHP {total.toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "none", background: cart.length === 0 ? "#d1d5db" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: cart.length === 0 ? "not-allowed" : "pointer" }}
          >
            Charge Order
          </button>
          {message && (
            <p style={{ marginTop: "10px", fontSize: "13px", color: "#059669", fontWeight: 600 }}>
              {message}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
