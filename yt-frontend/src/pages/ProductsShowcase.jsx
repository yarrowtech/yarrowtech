import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data/productData";
import ProductLogo from "../components/ProductLogo";
import "./ProductsShowcase.css";

// Same copy and imagery as the product cards on the home page (home4/index.html).
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const showcase = {
  "electronic-educare": {
    industry: "Education", name: "Electronic Educare",
    description: "LMS and ERP in one digital campus connecting students, teachers, parents and administrators.",
    image: photo("1509062522246-3755977927d7"), alt: "A teacher and students in a school classroom",
  },
  "retail-management-system": {
    industry: "Retail", name: "ERETAILMS",
    description: "Products, inventory, sales, vendors and employees in one platform with real-time insights.",
    image: photo("1556742049-0cfed4f6a45d"), alt: "A shop assistant billing a customer at a retail checkout",
  },
  "food-and-beverage-management-system": {
    industry: "Food & Beverage", name: "EFNBMMS",
    description: "Orders, inventory, kitchen workflows, staff and performance for restaurants, cafes and food chains.",
    image: photo("1577219491135-ce391730fb2c"), alt: "A chef plating a dish in a restaurant kitchen",
  },
  esportm: {
    industry: "Sports", name: "ESPORTM",
    description: "Player discovery, performance analytics, health metrics and data-driven club decisions.",
    image: photo("1526232761682-d26e03ac148e"), alt: "A coach talking with a youth football team on the pitch",
  },
};

export default function ProductsShowcase() {
  return (
    <section className="ps" aria-labelledby="ps-title">
      <div className="ps-wrap">
        <header className="ps-head">
          <p className="ps-eyebrow">Our products</p>
          <h1 id="ps-title">Built in-house, <em>shaped for your industry</em></h1>
          <p className="ps-lead">{products.length} platforms that make everyday work simpler.</p>
        </header>
        <ul className="ps-grid">
          {products.map(({ slug }) => {
            const { industry, name, description, image, alt } = showcase[slug];
            return (
              <li key={slug}>
                <Link to={`/products/${slug}`} className="ps-card">
                  <span className="ps-media"><img src={image} srcSet={[480, 800, 1200].map((w) => `${image.replace("w=1400", `w=${w}`)} ${w}w`).join(", ")} sizes="(min-width: 720px) 50vw, 100vw" alt={alt} width="1400" height="1050" loading="lazy" /></span>
                  <span className="ps-body">
                    <span>
                      <span className="ps-category">{industry}</span>
                      <h2>
                        <ProductLogo slug={slug} theme="dark" />
                        {/* The EEC artwork has no full name, so spell it out. */}
                        {slug === "electronic-educare" ? <span> {name}</span> : null}
                      </h2>
                      <span className="ps-description">{description}</span>
                    </span>
                    <span className="ps-arrow" aria-hidden="true">↗</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
