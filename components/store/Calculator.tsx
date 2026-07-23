"use client";

import { useMemo, useState } from "react";
import { materials } from "@/lib/products";
import { useCart } from "./CartProvider";

const LABOUR = 2; // fixed $/metre

export default function Calculator() {
  const { addToCart } = useCart();
  const [winWidth, setWinWidth] = useState(1.5);
  const [winHeight, setWinHeight] = useState(2.2);
  const [folds, setFolds] = useState(10);
  const [matPrice, setMatPrice] = useState(3);
  const [transport, setTransport] = useState(15);
  const [install, setInstall] = useState(20);
  const [hardware, setHardware] = useState(25);
  const [other, setOther] = useState(0);

  const { rows, total, metres } = useMemo(() => {
    const fullness = folds > 0 ? folds * 0.08 + 1 : 1.5;
    const m = winWidth * winHeight * fullness;
    const matCost = m * matPrice;
    const labourCost = m * LABOUR;
    const t = matCost + labourCost + transport + install + hardware + other;
    const r: [string, number][] = [
      [`Fabric (${m.toFixed(2)}m @ $${matPrice}/m)`, matCost],
      [`Labour (${m.toFixed(2)}m @ $${LABOUR}/m)`, labourCost],
    ];
    if (transport > 0) r.push(["Transport", transport]);
    if (install > 0) r.push(["Installation", install]);
    if (hardware > 0) r.push(["Hardware / Tracks", hardware]);
    if (other > 0) r.push(["Other costs", other]);
    return { rows: r, total: t, metres: m };
  }, [winWidth, winHeight, folds, matPrice, transport, install, hardware, other]);

  const num = (setter: (v: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setter(parseFloat(e.target.value) || 0);

  function addQuote() {
    if (total <= 0) {
      alert("Please fill in window details first.");
      return;
    }
    const matName = materials.find((m) => m.value === matPrice)?.label.split(" - ")[1] ?? "Custom";
    addToCart({ name: `Custom Quote (${matName})`, price: total, icon: "👥" });
  }

  return (
    <section id="pricing">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <div className="sec-label">Custom Quote</div>
          <div className="sec-title">Calculate Your Curtain Price</div>
          <div className="divider" style={{ margin: "20px auto" }} />
          <p className="sec-sub" style={{ margin: "0 auto" }}>
            Enter your window details to get an instant price estimate, then add it to your cart.
          </p>
        </div>
        <div className="calc-wrap">
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div className="sec-label" style={{ display: "block", textAlign: "center" }}>
              Window Details
            </div>
            <p style={{ fontSize: 13, fontFamily: "Arial,sans-serif", color: "#8b5e34", marginTop: 6 }}>
              All measurements in metres
            </p>
          </div>
          <div className="field-grid">
            <div className="field">
              <label>Window Width (m)</label>
              <input type="number" min="0.1" step="0.1" value={winWidth} onChange={num(setWinWidth)} />
            </div>
            <div className="field">
              <label>Window Height (m)</label>
              <input type="number" min="0.1" step="0.1" value={winHeight} onChange={num(setWinHeight)} />
            </div>
            <div className="field">
              <label>Number of Folds</label>
              <input type="number" min="1" step="1" value={folds} onChange={num(setFolds)} />
            </div>
            <div className="field">
              <label>Material Price per Metre</label>
              <select value={matPrice} onChange={(e) => setMatPrice(parseFloat(e.target.value))}>
                {materials.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="extras">
            <div className="extras-title">Additional Costs</div>
            <div className="field-grid">
              <div className="field">
                <label>Transport ($)</label>
                <input type="number" min="0" step="1" value={transport} onChange={num(setTransport)} />
              </div>
              <div className="field">
                <label>Installation ($)</label>
                <input type="number" min="0" step="1" value={install} onChange={num(setInstall)} />
              </div>
              <div className="field">
                <label>Hardware / Tracks ($)</label>
                <input type="number" min="0" step="1" value={hardware} onChange={num(setHardware)} />
              </div>
              <div className="field">
                <label>Other ($)</label>
                <input type="number" min="0" step="1" value={other} onChange={num(setOther)} />
              </div>
            </div>
          </div>
          <div className="result-box">
            <div className="result-label">Price Breakdown</div>
            <div>
              {rows.map(([label, amount]) => (
                <div className="result-row" key={label}>
                  <span>{label}</span>
                  <strong>${amount.toFixed(2)}</strong>
                </div>
              ))}
            </div>
            <div className="result-total">
              <span>Total Estimate</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>
          <p className="calc-note">
            Labour rate fixed at $2 per metre. Fabric metres = width x height x fullness factor. Estimates only.
          </p>
          <button className="add-quote-cart" onClick={addQuote}>
            Add Custom Quote to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
