"use client";
import { useEffect, useState } from "react";

const words = {
  ur: { welcome:"خوش آمدید", tagline:"آپ کے پسندیدہ بیگز، ایک ہی جگہ", heading:"اپنا پسندیدہ بیگ تلاش کریں", intro:"تصاویر دیکھیں، قیمت معلوم کریں اور آسانی سے آرڈر کریں۔", search:"بیگ تلاش کریں...", available:"دستیاب بیگز", loading:"بیگز لوڈ ہو رہے ہیں...", empty:"ابھی کوئی بیگ موجود نہیں", emptySub:"نئے بیگز جلد یہاں نظر آئیں گے۔", order:"واٹس ایپ پر آرڈر کریں", sell:"بیگ فروخت کریں", admin:"ایڈمن پینل", settings:"سیٹنگز", language:"زبان منتخب کریں", close:"بند کریں", view:"تصویر دیکھیں", footer:"© {year} بستا بیگ اسٹور", noImage:"تصویر دستیاب نہیں" },
  en: { welcome:"Welcome", tagline:"Your favourite bags, all in one place", heading:"Find your perfect bag", intro:"Explore photos, check prices and place your order with ease.", search:"Search bags...", available:"Available Bags", loading:"Loading bags...", empty:"No bags available yet", emptySub:"New bags will appear here soon.", order:"Order on WhatsApp", sell:"Sell a Bag", admin:"Admin Panel", settings:"Settings", language:"Choose language", close:"Close", view:"View image", footer:"© {year} Basta Bag Store", noImage:"Image unavailable" },
  ps: { welcome:"ښه راغلاست", tagline:"ستاسو خوښې بکسونه، ټول په یوه ځای کې", heading:"خپل خوښ بکس ومومئ", intro:"انځورونه وګورئ، بیه معلومه کړئ او په اسانۍ فرمایش وکړئ.", search:"بکس ولټوئ...", available:"شته بکسونه", loading:"بکسونه پورته کېږي...", empty:"اوس مهال بکس نشته", emptySub:"نوي بکسونه به ژر دلته ښکاره شي.", order:"په واټس‌اپ فرمایش وکړئ", sell:"بکس وپلورئ", admin:"اډمین پینل", settings:"امستنې", language:"ژبه وټاکئ", close:"بندول", view:"انځور وګورئ", footer:"© {year} بستا بیګ سټور", noImage:"انځور نشته" }
};

export default function Home() {
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  const [search,setSearch] = useState("");
  const [language,setLanguage] = useState("ur");
  const [settingsOpen,setSettingsOpen] = useState(false);
  const [selectedImage,setSelectedImage] = useState(null);
  const t = words[language];
  const rtl = language !== "en";

  useEffect(()=>{
    try { const saved = localStorage.getItem("basta-language"); if (saved && words[saved]) setLanguage(saved); } catch {}
    fetch("/api/products", { cache: "no-store" }).then(r=>r.ok?r.json():[]).then(d=>setProducts(Array.isArray(d)?d:[])).catch(()=>setProducts([])).finally(()=>setLoading(false));
  },[]);

  function changeLanguage(value) {
    setLanguage(value);
    try { localStorage.setItem("basta-language", value); } catch {}
    setSettingsOpen(false);
  }
  const shown=products.filter(p=>(p.name||"").toLowerCase().includes(search.toLowerCase()));
  function order(p){
    const msg = language === "en"
      ? `Hello, I would like to order this bag: ${p.name}, Price: Rs ${p.price_pkr}`
      : language === "ps"
      ? `السلام علیکم، دا بکس غواړم فرمایش کړم: ${p.name}، بیه: Rs ${p.price_pkr}`
      : `السلام علیکم، مجھے یہ بیگ آرڈر کرنا ہے: ${p.name}، قیمت: Rs ${p.price_pkr}`;
    window.open("https://wa.me/923194513547?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
  }

  return <main dir={rtl?"rtl":"ltr"} lang={language}>
    <header className="hero"><div className="wrap">
      <div className="topbar"><div><div className="brand">Basta <span>Store</span></div><p>{t.tagline}</p></div>
        <div className="topActions"><button className="settingsButton" onClick={()=>setSettingsOpen(v=>!v)} aria-label={t.settings}>⚙ <span>{t.settings}</span></button></div>
      </div>
      <nav className="storeLinks"><a className="adminLink" href="/seller">{t.sell}</a><a className="adminLink" href="/admin">{t.admin}</a></nav>
    </div></header>
    {settingsOpen && <div className="settingsShade" onClick={()=>setSettingsOpen(false)}><section className="settingsPanel" dir={rtl?"rtl":"ltr"} onClick={e=>e.stopPropagation()}>
      <div className="settingsHead"><h2>{t.settings}</h2><button onClick={()=>setSettingsOpen(false)} aria-label={t.close}>×</button></div>
      <label>{t.language}</label>
      <div className="languageChoices">
        <button className={language==="ur"?"chosen":""} onClick={()=>changeLanguage("ur")}>اردو</button>
        <button className={language==="en"?"chosen":""} onClick={()=>changeLanguage("en")}>English</button>
        <button className={language==="ps"?"chosen":""} onClick={()=>changeLanguage("ps")}>پښتو</button>
      </div>
    </section></div>}
    <section className="wrap content"><div className="intro"><div><small>{t.welcome}</small><h1>{t.heading}</h1><p>{t.intro}</p></div><div className="bagEmoji">👜</div></div>
    <input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search} />
    <h2 className="sectionTitle">{t.available}</h2>
    {loading?<p>{t.loading}</p>:shown.length===0?<div className="empty"><div>🛍️</div><h3>{t.empty}</h3><p>{t.emptySub}</p></div>:<div className="grid">{shown.map(p=><article className="product" key={p.id}>
      <button className="productImageButton" onClick={()=>p.image_url&&setSelectedImage({url:p.image_url,name:p.name})} aria-label={t.view}>
        {p.image_url?<img src={p.image_url} alt={p.name}/>:<div className="noImage">👜</div>}
        {p.image_url&&<span className="imageHint">⌕</span>}
      </button>
      <div className="productInfo"><h3>{p.name}</h3>{p.description&&<p>{p.description}</p>}<strong>Rs {Number(p.price_pkr).toLocaleString("en-PK")}</strong><button onClick={()=>order(p)}>{t.order}</button></div>
    </article>)}</div>}
    </section><footer>{t.footer.replace("{year}",String(new Date().getFullYear()))}</footer>
    {selectedImage&&<div className="imageViewer" onClick={()=>setSelectedImage(null)}><button className="imageClose" onClick={()=>setSelectedImage(null)} aria-label={t.close}>×</button><img src={selectedImage.url} alt={selectedImage.name} onClick={e=>e.stopPropagation()}/><div>{selectedImage.name}</div></div>}
  </main>;
}
