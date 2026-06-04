/* =============================================
   SILK · COMPONENTS
   React components for the landing page.
   Each component is a small, clearly-named function.
   ============================================= */

const { useState, useEffect } = React;

/* ----- NAV ----- */
function Nav() {
  return (
    <nav className="nav">
      <div className="nav__logo">Silk.</div>
      <div className="nav__links">
        <a href="#shop">Shop</a>
        <a href="#story">Our story</a>
        <a href="#visit">Visit</a>
        <a href="#journal">Journal</a>
      </div>
      <button className="nav__cta">Cart · 0</button>
    </nav>
  );
}

/* ----- HERO ----- */
function Hero({ headline }) {
  return (
    <section className="hero">
      <div className="hero__top">
        <div className="mono hero__badge">Est. Australia — №001</div>
        <div className="hero__meta">
          Open mon — sat<br/>
          07:30 — 19:00
        </div>
      </div>
      <div>
        <h1 className="display hero__title">Silk<span className="dot">.</span></h1>
        <div className="hero__tagrow">
          <div className="hero__tagline">{headline}</div>
          <div className="hero__subline">
            A small roastery &amp; coffee shop in Sidney. Beans, merch, and gift cards —
            shipped worldwide, brewed in person.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----- TICKER ----- */
function Ticker() {
  const items = [
    "Specialty coffee", "House roasted", "Shipped worldwide",
    "New drop every Month", "Since 2026"
  ];
  const track = [...items, ...items];
  return (
    <div className="ticker">
      <div className="ticker__track">
        {track.map((t, i) => (
          <div key={i} className="ticker__item">
            {t}<span className="dot"></span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----- STORY ----- */
function Story() {
  return (
    <section className="story" id="story">
      <div className="story__inner">
        <div className="story__image" role="img" aria-label="Cafe interior placeholder" />
        <div className="story__copy">
          <div className="story__head">
            <div className="mono num">№ 01 — Our story</div>
            <div className="mono">Since 2026</div>
          </div>
          <h2 className="story__title">
            A coffee shop, a <em>roastery,</em> a room to sit in.
          </h2>
          <p className="story__body">
            Silk started as a single espresso machine in a garage in Sidney. Today we
            roast every bean we serve in-house, ship orders worldwide, and still open
            the shutters at 7:30 every morning.
          </p>
          <p className="story__body">
            Every bag is roasted within eleven days of being brewed. Every piece of
            merch is made in small runs. Every gift card is a tiny invitation to slow
            down, for an hour.
          </p>
          <a href="#shop" className="story__link">Visit the shop →</a>
        </div>
      </div>
    </section>
  );
}

/* ----- SHOP ----- */
function QuickBuyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M9 3 V15 M3 9 H15"/>
    </svg>
  );
}

function Product({ product }) {
  return (
    <article className="product">
      <div
        className={`product__image ${product.id === "gift-50" ? "product__image--giftcard" : ""}`}
        style={{ backgroundImage: `url(${product.image})` }}
      >
        {product.badge && <div className="product__badge">{product.badge}</div>}
        <div className="product__quickbuy"><QuickBuyIcon/></div>
      </div>
      <div className="product__info">
        <div>
          <h3 className="product__name">{product.name}</h3>
          <p className="product__desc">{product.desc}</p>
        </div>
        <div className="product__price">{product.price}</div>
      </div>
    </article>
  );
}

function Shop() {
  const [active, setActive] = useState("all");
  const products = window.SILK_PRODUCTS;
  const categories = window.SILK_CATEGORIES;
  const filtered = active === "all"
    ? products
    : products.filter(p => p.category === active);

  return (
    <section className="shop" id="shop">
      <div className="shop__head">
        <h2 className="shop__title">The <em>shop.</em></h2>
        <div className="mono" style={{color: "var(--color-cobalt)"}}>№ 02 — All goods</div>
      </div>
      <div className="shop__filters">
        {categories.map(c => (
          <button
            key={c.key}
            className={"filter " + (active === c.key ? "filter--active" : "")}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="shop__grid">
        {filtered.map(p => <Product key={p.id} product={p} />)}
      </div>
    </section>
  );
}

/* ----- FEATURED ----- */
function Featured() {
  return (
    <section className="featured">
      <div className="featured__inner">
        <div>
          <div className="mono featured__eyebrow">№ 03 — Subscription</div>
          <h2 className="featured__title">
            A new bag, <em>every</em> month.
          </h2>
          <p className="featured__body">
            Pick a roast level, we'll send a freshly roasted 250g bag to your door on
            the first Monday of every month. Cancel anytime. First bag ships free.
          </p>
          <button className="featured__cta">Start subscription →</button>
        </div>
        <div className="featured__stats">
          <div>
            <p className="stat__num">12</p>
            <p className="stat__label">Origins this year</p>
          </div>
          <div>
            <p className="stat__num">11d</p>
            <p className="stat__label">Max roast-to-ship</p>
          </div>
          <div>
            <p className="stat__num">38</p>
            <p className="stat__label">Countries shipped</p>
          </div>
          <div>
            <p className="stat__num">$0</p>
            <p className="stat__label">Shipping over $40</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----- FOOTER ----- */
function Footer() {
  return (
    <footer className="footer" id="visit">
      <div className="footer__top">
        <div>
          <h4>Visit</h4>
          <p>4th Floor, Custom House 29 Alfred Street<br/>Sidney, Australia</p>
          <p style={{marginTop: 10}}>+61 2 9131 8872<br/>silk@coffee.com.au</p>
        </div>
        <div>
          <h4>Shop</h4>
          <a href="#">Coffee beans</a>
          <a href="#">Merch</a>
          <a href="#">Gift cards</a>
          <a href="#">Subscription</a>
        </div>
        <div>
          <h4>Find us</h4>
          <a href="#">Instagram</a>
          <a href="#">Spotify</a>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p style={{fontSize: 14, opacity: .85}}>A short note, the first Sunday of every month.</p>
          <div className="newsletter">
            <input type="email" placeholder="your@email.com" />
            <button>Subscribe →</button>
          </div>
        </div>
      </div>
      <div className="footer__logo">Silk<span className="dot">.</span></div>
      <div className="footer__bottom">
        <span>© 2026, Silk Coffee</span>
        <span>Roasted · poured · in Australia</span>
        <span>Terms · Privacy · Imprint</span>
      </div>
    </footer>
  );
}

/* ----- TWEAKS PANEL ----- */
function Tweaks({ state, setState }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "__activate_edit_mode") setOn(true);
      if (e.data.type === "__deactivate_edit_mode") setOn(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({type: "__edit_mode_available"}, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const update = (key, val) => {
    const next = { ...state, [key]: val };
    setState(next);
    window.parent.postMessage({type: "__edit_mode_set_keys", edits: { [key]: val }}, "*");
  };

  return (
    <div className={"tweaks " + (on ? "on" : "")}>
      <h5>Tweaks</h5>
      <div className="row">
        <label>Cobalt</label>
        <input type="color" value={state.cobalt} onChange={e => update("cobalt", e.target.value)} />
      </div>
      <div className="row">
        <label>Cream accent</label>
        <input type="color" value={state.cream} onChange={e => update("cream", e.target.value)} />
      </div>
      <div className="row">
        <label>Bone bg</label>
        <input type="color" value={state.bone} onChange={e => update("bone", e.target.value)} />
      </div>
      <div className="row" style={{flexDirection: "column", alignItems: "flex-start"}}>
        <label style={{marginBottom: 6}}>Hero tagline</label>
        <select value={state.headline} onChange={e => update("headline", e.target.value)} style={{width: "100%"}}>
          <option>Coffee, properly.</option>
          <option>A cafe, a roastery, a room.</option>
          <option>Slow, served warm.</option>
          <option>Every cup, pulled by hand.</option>
        </select>
      </div>
    </div>
  );
}

/* ----- APP ----- */
function App() {
  const [state, setState] = useState(window.SILK_TWEAK_DEFAULTS);

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--color-cobalt", state.cobalt);
    r.setProperty("--color-cream", state.cream);
    r.setProperty("--color-bone", state.bone);
  }, [state]);

  return (
    <>
      <Nav/>
      <Hero headline={state.headline}/>
      <Ticker/>
      <Story/>
      <Shop/>
      <Featured/>
      <Footer/>
      <Tweaks state={state} setState={setState}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
