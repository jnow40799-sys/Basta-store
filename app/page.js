"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  const [search,setSearch] = useState("");
  useEffect(()=>{ fetch("/api/products", { cache: "no-store" }).then(r=>r.ok?r.json():[]).then(d=>setProducts(Array.isArray(d)?d:[])).catch(()=>setProducts([])).finally(()=>setLoading(false)); },[]);
  const shown=products.filter(p=>(p.name||"").toLowerCase().includes(search.toLowerCase()));
  function order(p){
    const msg=`السلام علیکم، مجھے یہ بیگ آرڈر کرنا ہے: ${p.name}، قیمت: Rs ${p.price_pkr}`;
    window.open("https://wa.me/923194513547?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
  }
  return <main dir="rtl">
    <header className="hero"><div className="wrap"><div className="brand">بستا <span>بیگ اسٹور</span></div><p>آپ کے پسندیدہ بیگز، ایک ہی جگہ</p><nav className="storeLinks"><a className="adminLink" href="/seller">بیگ فروخت کریں</a><a className="adminLink" href="/admin">ایڈمن پینل</a></nav></div></header>
    <section className="wrap content"><div className="intro"><div><small>خوش آمدید</small><h1>اپنا پسندیدہ بیگ تلاش کریں</h1><p>تصاویر دیکھیں، قیمت معلوم کریں اور واٹس ایپ پر آرڈر کریں۔</p></div><div className="bagEmoji">👜</div></div>
    <input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="بیگ تلاش کریں..." />
    <h2 className="sectionTitle">دستیاب بیگز</h2>
    {loading?<p>بیگز لوڈ ہو رہے ہیں...</p>:shown.length===0?<div className="empty"><div>🛍️</div><h3>ابھی کوئی بیگ موجود نہیں</h3><p>نئے بیگز جلد یہاں نظر آئیں گے۔</p></div>:<div className="grid">{shown.map(p=><article className="product" key={p.id}>{p.image_url?<img src={p.image_url} alt={p.name}/>:<div className="noImage">👜</div>}<div className="productInfo"><h3>{p.name}</h3>{p.description&&<p>{p.description}</p>}<strong>Rs {Number(p.price_pkr).toLocaleString("en-PK")}</strong><button onClick={()=>order(p)}>واٹس ایپ پر آرڈر کریں</button></div></article>)}</div>}
    </section><footer>© {new Date().getFullYear()} بستا بیگ اسٹور</footer>
  </main>;
}
