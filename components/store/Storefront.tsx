import Nav from "./Nav";
import Products from "./Products";
import Calculator from "./Calculator";
import CartDrawer from "./CartDrawer";
import PaymentModal from "./PaymentModal";
import WhatsappIcon from "./WhatsappIcon";

const WHATSAPP_HREF =
  "https://wa.me/263773418880?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Luxer%20Drapery%20Designs.";

/**
 * Public storefront landing page — a faithful conversion of luxe_landing.html.
 * Every element lives inside the `.luxe-store` wrapper so its global-ish styles
 * (body/nav/section/*) stay scoped and never leak into the admin dashboard.
 * Interactive pieces (Nav, Products, Calculator, CartDrawer, PaymentModal) are
 * client components fed by the CartProvider supplied by the (store) layout.
 */
export default function Storefront() {
  return (
    <div className="luxe-store">
      <Nav />

      {/* HERO */}
      <div className="hero">
        <div className="hero-badge">AI-Powered Business Management</div>
        <h1>
          Elegant Curtains.
          <br />
          <em>Effortless Finances.</em>
        </h1>
        <p>
          Luxer Drapery Designs brings luxury craftsmanship together with intelligent AI, automating
          your invoices, receipts, and monthly financial reports.
        </p>
        <div className="hero-btns">
          <a href="#products" className="btn-gold">
            Shop Now
          </a>
          <a href="#features" className="btn-ol">
            See How It Works
          </a>
        </div>
      </div>

      {/* PROBLEM / SOLUTION */}
      <section className="prob" id="about">
        <div className="container">
          <div className="prob-grid">
            <div>
              <div className="sec-label">The Challenge</div>
              <div className="sec-title">
                Running a drapery business should not mean drowning in paperwork
              </div>
              <div className="divider" />
              <ul className="pain-list">
                <li>
                  <div className="p-icon">📋</div>
                  <div>Manually creating invoices for every client order takes hours each week</div>
                </li>
                <li>
                  <div className="p-icon">🧾</div>
                  <div>Keeping track of receipts and payments across dozens of projects is chaotic</div>
                </li>
                <li>
                  <div className="p-icon">📊</div>
                  <div>End-of-month financial reports require hours of spreadsheet work</div>
                </li>
                <li>
                  <div className="p-icon">⌛</div>
                  <div>Time spent on admin is time taken away from crafting beautiful draperies</div>
                </li>
              </ul>
            </div>
            <div className="sol-card">
              <h3>Meet Your AI Business Agent</h3>
              <p>
                Our intelligent agent handles your entire financial period cycle, from generating
                professional invoices to reconciling receipts and compiling detailed monthly reports,
                all automatically.
              </p>
              <div className="stat-grid">
                <div className="stat">
                  <div className="stat-n">90%</div>
                  <div className="stat-l">Less admin time</div>
                </div>
                <div className="stat">
                  <div className="stat-n">3x</div>
                  <div className="stat-l">Faster invoicing</div>
                </div>
                <div className="stat">
                  <div className="stat-n">100%</div>
                  <div className="stat-l">Accurate reports</div>
                </div>
                <div className="stat">
                  <div className="stat-n">24/7</div>
                  <div className="stat-l">AI availability</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <div className="sec-label">What We Do</div>
            <div className="sec-title" style={{ margin: "0 auto" }}>
              Three pillars of financial clarity
            </div>
            <div className="divider" style={{ margin: "20px auto" }} />
            <p className="sec-sub" style={{ margin: "0 auto" }}>
              Everything your drapery business needs to manage its financial period, beautifully
              automated.
            </p>
          </div>
          <div className="feat-grid">
            <div className="feat-card">
              <div className="feat-icon">🧾</div>
              <h3>Invoice Generation</h3>
              <p>
                Automatically generate branded invoices for every order. Include fabric details,
                measurements, labour costs, and payment terms.
              </p>
              <div className="feat-tags">
                <span className="tag">Auto-send</span>
                <span className="tag">Custom branding</span>
                <span className="tag">PDF export</span>
              </div>
            </div>
            <div className="feat-card">
              <div className="feat-icon">📝</div>
              <h3>Receipt Management</h3>
              <p>
                Capture, categorise, and store all receipts for supplier fabrics, hardware, and
                delivery costs. AI reconciles and flags discrepancies.
              </p>
              <div className="feat-tags">
                <span className="tag">Smart scan</span>
                <span className="tag">Auto-match</span>
                <span className="tag">Cloud stored</span>
              </div>
            </div>
            <div className="feat-card">
              <div className="feat-icon">📊</div>
              <h3>Monthly Period Reports</h3>
              <p>
                Get a full financial report at period end covering revenue, expenses, profit margins,
                and trend analysis, ready in seconds.
              </p>
              <div className="feat-tags">
                <span className="tag">Visual charts</span>
                <span className="tag">Trend analysis</span>
                <span className="tag">One-click export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how" id="how">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <div className="sec-label">The Process</div>
            <div className="sec-title">Simple. Smart. Seamless.</div>
            <div className="divider" style={{ margin: "20px auto", background: "rgba(201,168,76,0.4)" }} />
            <p className="sec-sub" style={{ margin: "0 auto" }}>
              Your AI agent works in the background. Three steps to complete financial clarity.
            </p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Connect Your Business</h3>
              <p>Set up your profile, add your branding, and link your client list in under 10 minutes.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>AI Handles the Admin</h3>
              <p>Every order triggers automatic invoice creation. Receipts are captured and matched.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Review Your Reports</h3>
              <p>
                At month end your full financial report is ready. Review, download, and share with your
                accountant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS / SHOP */}
      <Products />

      {/* TESTIMONIALS */}
      <section className="testi">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <div className="sec-label">Client Stories</div>
            <div className="sec-title">Trusted by drapery professionals</div>
            <div className="divider" style={{ margin: "20px auto" }} />
          </div>
          <div className="testi-grid">
            <div className="testi-card">
              <div className="stars">★★★★★</div>
              <p>
                Luxer Drapery Designs AI agent completely transformed how I manage my studio finances.
                Admin that took two days now happens overnight.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="avatar">SM</div>
                <div>
                  <div className="auth-name">Sarah Moyo</div>
                  <div className="auth-role">Owner, SM Interiors Studio</div>
                </div>
              </div>
            </div>
            <div className="testi-card">
              <div className="stars">★★★★★</div>
              <p>
                The monthly reports are outstanding. My accountant was impressed. Everything is
                perfectly categorised and easy to understand.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="avatar">TC</div>
                <div>
                  <div className="auth-name">Themba Chigwedere</div>
                  <div className="auth-role">Director, Elite Drapery Co.</div>
                </div>
              </div>
            </div>
            <div className="testi-card">
              <div className="stars">★★★★★</div>
              <p>
                As a small business I could not afford a bookkeeper. This AI agent gives me everything I
                need at a fraction of the cost.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="avatar">PD</div>
                <div>
                  <div className="auth-name">Priya Dlamini</div>
                  <div className="auth-role">Founder, Silkthread Designs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE CALCULATOR */}
      <Calculator />

      {/* CTA */}
      <div className="cta-sec" id="contact">
        <h2>Ready to simplify your financial period?</h2>
        <p>Join drapery businesses already saving hours every month with our AI agent.</p>
        <div className="cta-form">
          <input type="email" placeholder="Enter your business email" />
          <button type="button" className="btn-gold">
            Get Started
          </button>
        </div>
        <div style={{ marginTop: 36 }}>
          <p
            style={{
              fontSize: 14,
              fontFamily: "Arial,sans-serif",
              color: "rgba(255,255,255,0.6)",
              marginBottom: 16,
            }}
          >
            Have a question? Chat with us on WhatsApp
          </p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "#25D366",
              color: "#fff",
              fontFamily: "Arial,sans-serif",
              fontSize: 14,
              fontWeight: 700,
              padding: "13px 28px",
              borderRadius: 4,
            }}
          >
            <WhatsappIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo">
                Luxer <span>Drapery</span> Designs
              </div>
              <div className="footer-tag">Elegant curtains. Intelligent finances.</div>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Product</h4>
                <ul>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#products">Shop</a></li>
                  <li><a href="#pricing">Quote</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Blog</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Legal</h4>
                <ul>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">2026 Luxer Drapery Designs. All rights reserved.</div>
            <div className="footer-copy">Payments secured by EcoCash and PayNow.</div>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a className="wa-float" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
        <WhatsappIcon />
        <span>Chat with Us</span>
      </a>

      {/* CART + PAYMENT (fixed overlays, driven by CartProvider) */}
      <CartDrawer />
      <PaymentModal />
    </div>
  );
}
