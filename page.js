
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.ok ? res.json() : [])
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) =>
    (p.name || "").toLowerCase().includes(search.toLowerCase())
  );

  function orderBag(product) {
    const message =
      `السلام علیکم، مجھے یہ بیگ آرڈر کرنا ہے: ${product.name}، قیمت: Rs ${product.price_pkr}`;
    window.open(
      "https://wa.me/923194513547?text=" + encodeURIComponent(message),
      "_blank"
    );
  }

  return (
    <main dir="rtl">
      <header style={{
        background: "#123c2b",
        color: "white",
        padding: "22px",
        textAlign: "center"
      }}>
        <h1>بستا بیگ اسٹور</h1>
        <p>اپنا پسندیدہ بیگ خریدیں اور فروخت کریں</p>
      </header>

      <section style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "20px"
      }}>
        <h2>خوش آمدید!</h2>
        <p>بہترین بیگز ایک ہی جگہ پر۔</p>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بیگ تلاش کریں..."
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "9px",
            border: "1px solid #ccc"
          }}
        />

        <h2 style={{ marginTop: "25px" }}>دستیاب بیگز</h2>

        {loading && <p>بیگز لوڈ ہو رہے ہیں...</p>}

        {!loading && filtered.length === 0 && (
          <p>فی الحال کوئی بیگ موجود نہیں۔ جلد نئے بیگز شامل ہوں گے۔</p>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "15px"
        }}>
          {filtered.map((p) => (
            <article key={p.id} style={{
              background: "white",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "14px"
            }}>
              {p.image_url && (
                <img
                  src={p.image_url}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />
              )}
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <h3>Rs {p.price_pkr}</h3>
              <button onClick={() => orderBag(p)}>
                واٹس ایپ پر آرڈر کریں
              </button>
            </article>
          ))}
        </div>

        <section style={{
          background: "#e9f4ed",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "30px",
          textAlign: "center"
        }}>
          <h2>کیا آپ بیگ فروخت کرنا چاہتے ہیں؟</h2>
          <p>سیلر بنیں اور اپنے بیگز اسٹور پر لگائیں۔</p>
          <a
            href="/seller"
            style={{
              display: "inline-block",
              background: "#16834b",
              color: "white",
              padding: "12px 22px",
              borderRadius: "8px",
              textDecoration: "none"
            }}
          >
            سیلر رجسٹریشن
          </a>
        </section>
      </section>

      <footer style={{
        background: "#123c2b",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        © 2026 Basta Store
      </footer>
    </main>
  );
}
