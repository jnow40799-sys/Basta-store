"use client";
import { useEffect, useState } from "react";

const words = {
  ur: { welcome:"خوش آمدید", tagline:"آپ کے پسندیدہ بیگز، ایک ہی جگہ", heading:"اپنا پسندیدہ بیگ تلاش کریں", intro:"تصاویر دیکھیں، قیمت معلوم کریں اور آسانی سے آرڈر کریں۔", search:"بیگ تلاش کریں...", available:"دستیاب بیگز", loading:"بیگز لوڈ ہو رہے ہیں...", empty:"ابھی کوئی بیگ موجود نہیں", emptySub:"نئے بیگز جلد یہاں نظر آئیں گے۔", order:"واٹس ایپ پر آرڈر کریں", sell:"بیگ فروخت کریں", admin:"ایڈمن پینل", settings:"سیٹنگز", language:"زبان منتخب کریں", close:"بند کریں", view:"تصویر دیکھیں", footer:"© {year} بستا بیگ اسٹور", noImage:"تصویر دستیاب نہیں", returnTitle:"واپسی اور تبدیلی کی پالیسی", returnIntro:"اگر آپ کو آرڈر کیا ہوا بیگ پسند نہ آئے یا اس میں ڈیلیوری کے وقت کوئی خرابی ہو تو ہمیں بتائیں۔ ہم واپسی کا انتظام کریں گے۔", return1:"پسند نہ آنے کی صورت میں بھی واپسی کی درخواست کر سکتے ہیں۔", return2:"خرابی یا غلط پروڈکٹ ملنے پر ہم واپسی یا تبدیلی میں مدد کریں گے۔", return3:"واپس کیا جانے والا بیگ غیر استعمال شدہ اور اپنی اصل حالت میں ہونا چاہیے۔", return4:"استعمال، غلط استعمال یا گاہک کی وجہ سے نقصان پہنچنے والی چیز واپسی کے لیے قبول نہیں ہوگی۔", return5:"واپسی کے لیے واٹس ایپ پر آرڈر نمبر اور مسئلے کی تفصیل بھیجیں۔" },
  en: { welcome:"Welcome", tagline:"Your favourite bags, all in one place", heading:"Find your perfect bag", intro:"Explore photos, check prices and place your order with ease.", search:"Search bags...", available:"Available Bags", loading:"Loading bags...", empty:"No bags available yet", emptySub:"New bags will appear here soon.", order:"Order on WhatsApp", sell:"Sell a Bag", admin:"Admin Panel", settings:"Settings", language:"Choose language", close:"Close", view:"View image", footer:"© {year} Basta Bag Store", noImage:"Image unavailable", returnTitle:"Returns & Exchanges", returnIntro:"If you do not like the bag you ordered, or it arrives with a defect, contact us. We will arrange the return.", return1:"You may request a return if the product is not what you expected.", return2:"If the item arrives defective or incorrect, we will help arrange a return or exchange.", return3:"Returned bags must be unused and in their original condition.", return4:"Items damaged through use, misuse, or customer-caused damage are not eligible for return.", return5:"For a return, send your order number and a description of the issue to us on WhatsApp." },
  ps: { welcome:"ښه راغلاست", tagline:"ستاسو خوښې بکسونه، ټول په یوه ځای کې", heading:"خپل خوښ بکس ومومئ", intro:"انځورونه وګورئ، بیه معلومه کړئ او په اسانۍ فرمایش وکړئ.", search:"بکس ولټوئ...", available:"شته بکسونه", loading:"بکسونه پورته کېږي...", empty:"اوس مهال بکس نشته", emptySub:"نوي بکسونه به ژر دلته ښکاره شي.", order:"په واټس‌اپ فرمایش وکړئ", sell:"بکس وپلورئ", admin:"اډمین پینل", settings:"امستنې", language:"ژبه وټاکئ", close:"بندول", view:"انځور وګورئ", footer:"© {year} بستا بیګ سټور", noImage:"انځور نشته", returnTitle:"د بېرته سپارلو او بدلولو تګلاره", returnIntro:"که فرمایش شوی بکس مو خوښ نه شي یا د رسېدو پر وخت خراب وي، موږ سره اړیکه ونیسئ. موږ به د بېرته سپارلو بندوبست وکړو.", return1:"که محصول مو خوښ نه شي، د بېرته سپارلو غوښتنه کولی شئ.", return2:"که توکی خراب یا ناسم در ورسېږي، د بېرته سپارلو یا بدلولو کې مرسته کوو.", return3:"بېرته سپارل کېدونکی بکس باید نه وي کارول شوی او په اصلي حالت کې وي.", return4:"هغه توکي چې د کارولو، ناسم استعمال یا د پېرودونکي له امله خراب شوي وي، نه منل کېږي.", return5:"د بېرته سپارلو لپاره د فرمایش شمېره او د ستونزې تفصیل په واټس‌اپ راولېږئ." }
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
    </section><section className="wrap returnPolicy"><h2>{t.returnTitle}</h2><p>{t.returnIntro}</p><ul><li>{t.return1}</li><li>{t.return2}</li><li>{t.return3}</li><li>{t.return4}</li><li>{t.return5}</li></ul><a href="https://wa.me/923194513547" target="_blank" rel="noreferrer">{t.order}</a></section><footer>{t.footer.replace("{year}",String(new Date().getFullYear()))}</footer>
    {selectedImage&&<div className="imageViewer" onClick={()=>setSelectedImage(null)}><button className="imageClose" onClick={()=>setSelectedImage(null)} aria-label={t.close}>×</button><img src={selectedImage.url} alt={selectedImage.name} onClick={e=>e.stopPropagation()}/><div>{selectedImage.name}</div></div>}
  </main>;
}
