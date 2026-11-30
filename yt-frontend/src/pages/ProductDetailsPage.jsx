import React, { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getProductBySlug } from "../data/productData";
import { trackProductPageVisit } from "../services/adminService";
import { trackProductExploreClick } from "../services/productTracking";
import Seo from "../components/Seo";
import ProductLanding from "./ProductLanding";
import "./ProductDetailsPage.css";

export default function ProductDetailsPage() {
  const { productSlug } = useParams();
  const product = getProductBySlug(productSlug);
  const pageStartedAt = useRef(Date.now());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    pageStartedAt.current = Date.now();

    // One visit per page load: a stable id lets the server ignore repeat sends.
    const visitId = globalThis.crypto?.randomUUID ? crypto.randomUUID() : `v_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
    let sent = false;

    const sendVisit = () => {
      if (sent || !product) return;
      sent = true;
      const durationMs = Date.now() - pageStartedAt.current;
      const payload = {
        visitId,
        path: `/products/${productSlug || "unknown"}`,
        title: product?.name || "Product page",
        referrer: document.referrer || "Direct",
        userAgent: navigator.userAgent,
        durationMs,
      };

      const baseUrl = String(import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
      const apiBase = baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
      const endpoint = `${apiBase}/erp/admin/product-analytics/track`;

      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
        navigator.sendBeacon(endpoint, blob);
        return;
      }

      trackProductPageVisit(payload).catch(() => undefined);
    };

    // pagehide covers tab close and reload; the cleanup covers in-app navigation.
    window.addEventListener("pagehide", sendVisit);

    return () => {
      window.removeEventListener("pagehide", sendVisit);
      sendVisit();
    };
  }, [productSlug, product?.name]);

  if (!product) {
    return (
      <main className="product-detail-page">
        <Seo title="Product not found" path={`/products/${productSlug}`} noindex />
        <section className="product-detail-empty">
          <h1>Product not found</h1>
          <p>The product you are looking for is not available.</p>
          <Link to="/products" className="product-back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            Back to products
          </Link>
        </section>
      </main>
    );
  }

  return <ProductLanding product={product} />;
}
