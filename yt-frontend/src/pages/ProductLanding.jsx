import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import Seo from "../components/Seo";
import { trackProductExploreClick } from "../services/productTracking";
import ProductLogo from "../components/ProductLogo";
import "./ProductLanding.css";

// Product detail pages, styled after the home page (home4/index.html).
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export const productPresentation = {
  "electronic-educare": {
    seoTitle: "School ERP & LMS Software | EEC",
    title: "EEC", accent: "Electronic Educare",
    demoLabel: "Register your school",
    image: photo("1509062522246-3755977927d7"), alt: "A teacher and students in a school classroom", focus: "50% 30%",
    modules: ["Academic Management", "Student Information", "Online Learning", "Fees & Accounts", "Communication", "Reports & Analytics"],
    highlights: [
      ["Used by", "Schools"],
      ["All-in-one", "ERP and LMS platform"],
      ["Secure & scalable", "For growing institutions"],
      ["Accessible anywhere", "On web and mobile"],
    ],
  },
  "retail-management-system": {
    seoTitle: "Retail Management Software | ERETAILMS",
    title: "ERETAILMS", accent: "Retail Management System",
    image: photo("1556742049-0cfed4f6a45d"), alt: "A shop assistant billing a customer at a retail checkout", focus: "50% 30%",
    modules: ["Product Management", "Inventory Tracking", "Sales & Billing", "Purchase & Vendors", "Staff Management", "Customer Management", "Reports & Analytics"],
    highlights: [
      ["Used by", "Retail shops, supermarkets and distributors"],
      ["All-in-one", "Stock, billing and vendors"],
      ["Secure & scalable", "For multi-store chains"],
      ["Accessible anywhere", "Web-based and cloud-secure"],
    ],
  },
  "food-and-beverage-management-system": {
    seoTitle: "Restaurant Management Software | EFNBMMS",
    title: "EFNBMMS", accent: "Food & Beverage Management System",
    image: photo("1577219491135-ce391730fb2c"), alt: "A chef plating a dish in a restaurant kitchen", focus: "50% 45%",
    demoLabel: "Request Demo",
    seoDescription: "Restaurant ERP for orders, inventory, kitchen workflows, staff and business reports in cafes, cloud kitchens and food chains.",
    modules: ["Order Management", "Menu Management", "Inventory Control", "Kitchen Operations", "Staff Management", "Accounts & Billing", "Reports & Analytics"],
    highlights: [
      ["Used by", "Restaurants, cafes and cloud kitchens"],
      ["All-in-one", "Orders, kitchen and ERP"],
      ["Secure & scalable", "For multi-branch food chains"],
      ["Accessible anywhere", "Web-based and cloud-secure"],
    ],
  },
  esportm: {
    seoTitle: "Sports Management Software | ESPORTM",
    title: "ESPORTM", accent: "Sports Management System",
    image: photo("1526232761682-d26e03ac148e"), alt: "A coach talking with a youth football team on the pitch",
    modules: ["Player Profiles", "Performance Metrics", "Health Tracking", "Coach Workflows", "Match Analysis", "Club Management", "Reports & Insights"],
    highlights: [
      ["Used by", "Academies, clubs and tournament organizers"],
      ["All-in-one", "Players, coaches and analytics"],
      ["Secure & scalable", "For growing sports organizations"],
      ["Accessible anywhere", "Web-based and cloud-secure"],
    ],
  },
};

const SIGNUP_LABELS = { admin: "Sign Up as Admin", vendor: "Sign Up as Vendor" };

// Fade sections up as they scroll into view. Content stays visible without JS.
function useReveal(key) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("pl-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    const items = [...ref.current.querySelectorAll("[data-reveal]")];
    items.forEach((item) => { item.classList.add("pl-reveal"); observer.observe(item); });
    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("pl-reveal", "pl-in"));
    };
  }, [key]);
  return ref;
}

function Actions({ product, demoLabel }) {
  const signups = Object.entries(product.signupPaths || {});
  return (
    <div className="pl-actions">
      {signups.map(([key, path], index) => (
        <Link key={key} to={path} className={`pl-btn ${index === 0 ? "pl-btn-primary" : "pl-btn-ghost"}`}>
          {SIGNUP_LABELS[key] || "Sign Up & Subscribe"} <span aria-hidden="true">→</span>
        </Link>
      ))}
      {product.productUrl ? (
        <a
          className={`pl-btn ${signups.length ? "pl-btn-ghost" : "pl-btn-primary"}`}
          href={product.productUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackProductExploreClick(product)}
        >
          {demoLabel || "See Demo"} <span aria-hidden="true">→</span>
        </a>
      ) : !signups.length ? (
        <button type="button" className="pl-btn pl-btn-ghost" disabled>Product Link Coming Soon</button>
      ) : null}
    </div>
  );
}

export default function ProductLanding({ product }) {
  const view = productPresentation[product.slug];
  const ref = useReveal(product.slug);
  const path = `/products/${product.slug}`;
  const crumbs = [{ name: "Products", path: "/products" }, { name: product.shortName, path }];

  return (
    <main className="pl" ref={ref}>
      <Seo title={view.seoTitle} description={view.seoDescription || product.description} path={path} breadcrumbs={crumbs} />

      <section className="pl-hero">
        <div className="pl-wrap">
          <Breadcrumbs items={crumbs} />
          <p className="pl-eyebrow">{product.category}</p>
          <h1>
            <span className="pl-logo"><ProductLogo slug={product.slug} /></span>{" "}
            <em>{view.accent}</em>
          </h1>
          <div className="pl-hero-row">
            <p className="pl-lead">{product.description}</p>
            <Actions product={product} demoLabel={view.demoLabel} />
          </div>
          <figure className="pl-media"><img src={view.image} srcSet={[640, 1100, 1800].map((w) => `${view.image.replace("w=1800", `w=${w}`)} ${w}w`).join(", ")} sizes="100vw" alt={view.alt} style={{ objectPosition: view.focus }} width="1800" height="1200" fetchPriority="high" /></figure>
        </div>
      </section>

      <div className="pl-marquee">
        <div className="pl-marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-label={copy ? undefined : "Modules"} aria-hidden={copy ? "true" : undefined}>
              {view.modules.map((module) => <li key={module}>{module}<span aria-hidden="true">✦</span></li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className="pl-section">
        <div className="pl-wrap pl-split">
          <p className="pl-eyebrow">(01) Overview</p>
          <div data-reveal>
            <p className="pl-statement">{product.writeup}</p>
          </div>
        </div>
        <div className="pl-wrap">
          <dl className="pl-highlights" data-reveal>
            {view.highlights.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pl-section pl-flush">
        <div className="pl-wrap">
          <p className="pl-eyebrow">(02) What it does</p>
          <h2 className="pl-title">Features <em>that work</em></h2>
          <ol className="pl-rows">
            {product.features.map((feature, index) => (
              <li key={feature} data-reveal>
                <span className="pl-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{feature}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pl-section pl-ink">
        <div className="pl-wrap">
          <p className="pl-eyebrow">(03) Why choose {view.title}</p>
          <h2 className="pl-title">What you <em>gain</em></h2>
          <ul className="pl-cards">
            {product.outcomes.map((outcome) => <li key={outcome} data-reveal>{outcome}</li>)}
          </ul>
        </div>
      </section>

      <section className="pl-section pl-band">
        <div className="pl-wrap pl-split">
          <div>
            <p className="pl-eyebrow">(04) Who can use it</p>
            <h2 className="pl-subtitle">Made for <em>your team</em></h2>
          </div>
          <ul className="pl-chips" data-reveal>
            {product.audience.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="pl-section">
        <div className="pl-wrap" data-reveal>
          <p className="pl-eyebrow">Ready when you are</p>
          <h2 className="pl-title">See it <em>in action</em></h2>
          <Actions product={product} demoLabel={view.demoLabel} />
          <p className="pl-more"><Link to="/products">← All products</Link></p>
        </div>
      </section>
    </main>
  );
}
