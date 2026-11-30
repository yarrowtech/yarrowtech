import React from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/productData";

// Concise showcase copy and accents; product detail pages keep the fuller data.
const showcase = {
  "electronic-educare": {
    title: "EEC", industry: "Education", name: "Electronic Educare",
    lines: ["School ERP + learning", "Students • teachers • exams", "Classes • reports"],
    accent: "#b7791f", text: "#855600", path: "M440 370 H422 V200 H390",
  },
  "retail-management-system": {
    title: "ERetailMS", industry: "Retail", name: "Retail Management System",
    lines: ["Connected retail operations", "Inventory • sales • vendors", "Products • reports"],
    accent: "#2563eb", text: "#1d4ed8", path: "M560 370 H578 V200 H610",
  },
  "food-and-beverage-management-system": {
    title: "EFNBMMS", industry: "Food & beverage", name: "Food & Beverage Management System",
    lines: ["Restaurant and kitchen operations", "Orders • menu • inventory", "Staff • kitchen operations"],
    accent: "#15803d", text: "#136c34", path: "M440 430 H422 V600 H390",
  },
  esportm: {
    title: "ESPORTM", industry: "Sports", name: "Sports Management System",
    lines: ["SportM", "Players • teams • matches", "Performance analytics"],
    accent: "#7c3aed", text: "#6d28d9", path: "M560 430 H578 V600 H610",
  },
};

export default function Home2Products({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="products" className="light-products light-section">
      <div className="light-shell">
        <div className="light-heading">
          <p className="light-kicker">The YarrowTech product family</p>
          <Heading>Four industries. One shared vision.</Heading>
          <p>Purpose-built platforms that make everyday work simpler.</p>
        </div>
        <div className="ecosystem">
          <svg className="ecosystem-lines" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
            {products.map(({ slug }) => <path key={slug} d={showcase[slug].path} stroke={showcase[slug].accent} />)}
          </svg>
          <div className="ecosystem-hub">
            <strong>YarrowTech</strong>
            <b>Product ecosystem</b>
            <span>{products.length} industry platforms</span>
          </div>
          {products.map(({ slug }, index) => {
            const { title, industry, name, lines, accent, text } = showcase[slug];
            return (
              <article key={slug} className="ecosystem-card" style={{ "--product-accent": accent, "--product-text": text }}>
                <div className="ecosystem-card-top">
                  <span className="ecosystem-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{industry}</span>
                </div>
                <h3>{title}</h3>
                <p className="ecosystem-name">{name}</p>
                <ul>{lines.map(line => <li key={line}>{line}</li>)}</ul>
                <Link to={`/products/${slug}`}>
                  Explore platform<span className="sr-only">: {title}</span><span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
        <p className="ecosystem-note">Connected by the YarrowTech brand. Each platform serves its own industry.</p>
      </div>
    </section>
  );
}
