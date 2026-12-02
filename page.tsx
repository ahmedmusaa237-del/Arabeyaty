const cars = [
  {name:"هيونداي إلنترا AD",year:"2021",km:"45,000 كم",city:"القاهرة",price:"850,000",gear:"أوتوماتيك"},
  {name:"كيا سبورتاج",year:"2020",km:"62,000 كم",city:"الجيزة",price:"1,250,000",gear:"أوتوماتيك"},
  {name:"تويوتا كورولا",year:"2022",km:"31,000 كم",city:"الإسكندرية",price:"1,100,000",gear:"أوتوماتيك"}
];
export default function Home(){
 return <main>
  <div className="topbar"><div className="container topin"><span>سوق السيارات في مصر</span><span>العربية | English</span></div></div>
  <header className="nav"><div className="container navin"><a className="brand" href="#">عربيتي<span>.</span></a><nav className="links"><a href="#cars">تصفح السيارات</a><a href="#features">كيف تعمل عربيتي؟</a><a href="#about">عن المنصة</a></nav><div><button className="btn light">تسجيل الدخول</button> <button className="btn primary">＋ أضف سيارتك</button></div></div></header>
  <section className="hero"><div className="container"><div className="eyebrow">سيارتك القادمة تبدأ من هنا</div><h1>دور على عربيتك…<br/>أو خلّي عربيتك تلاقي مشتريها</h1><p>منصة واحدة تجمع البائعين والمشترين في كل أنحاء مصر.</p>
   <div className="search">
    <div className="field"><label>الماركة</label><select><option>كل الماركات</option><option>هيونداي</option><option>تويوتا</option><option>كيا</option></select></div>
    <div className="field"><label>الموديل</label><select><option>كل الموديلات</option><option>إلنترا</option><option>كورولا</option></select></div>
    <div className="field"><label>السعر</label><select><option>كل الأسعار</option><option>أقل من 500 ألف</option><option>500 ألف - مليون</option><option>أكثر من مليون</option></select></div>
    <div className="field"><label>المحافظة</label><select><option>كل المحافظات</option><option>القاهرة</option><option>الجيزة</option><option>الإسكندرية</option></select></div>
    <button className="btn primary">ابحث عن سيارة</button>
   </div></div></section>
  <section className="section" id="cars"><div className="container"><div className="heading"><div><h2>سيارات مميزة</h2><p>نماذج تجريبية لتصميم الصفحة الرئيسية</p></div><a href="#" style={{color:"#1769e0",fontWeight:800}}>عرض كل السيارات ←</a></div>
   <div className="cars">{cars.map(car=><article className="card" key={car.name}><div className="carpic">🚘</div><div className="body"><h3>{car.name}</h3><div className="meta">{car.year} · {car.city}</div><div className="price">{car.price} جنيه</div><div className="tags"><span className="tag">{car.km}</span><span className="tag">{car.gear}</span><span className="tag">بنزين</span></div></div></article>)}</div>
  </div></section>
  <section className="section features" id="features"><div className="container"><div className="heading"><div><h2>ليه عربيتي؟</h2><p>تجربة أبسط لبيع وشراء السيارات</p></div></div><div className="featuregrid">
   <article className="feature"><div>🔎</div><h3>ابحث بسهولة</h3><p>فلتر النتائج حسب الماركة والسعر والسنة والمكان.</p></article>
   <article className="feature"><div>📸</div><h3>اعرض عربيتك</h3><p>أضف بيانات السيارة وصورها وتابع استفسارات المهتمين.</p></article>
   <article className="feature"><div>🛡️</div><h3>إعلانات تحت المراجعة</h3><p>مراجعة الإعلانات تساعد على تحسين جودة المعلومات المعروضة.</p></article>
  </div></div></section>
  <footer id="about"><div className="container">© {new Date().getFullYear()} عربيتي — سوق السيارات في مصر</div></footer>
 </main>
}
