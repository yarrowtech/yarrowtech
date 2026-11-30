import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "../../utils/sectionNavigation";
import "./Home2Performance.css";
import Seo from "../../components/Seo";
import Home2Hero from "./Home2Hero";
import Home2Services from "./Home2Services";
import Home2Products from "./Home2Products";
import Home2Expertise from "./Home2Expertise";
import Home2FAQ from "./Home2FAQ";
import Home2About from "./Home2About";
import Home2Footer from "./Home2Footer";
import { Industries, Process, Conversion, Reasons } from "./Home2Journey";

export default function Home2() {
  const { hash } = useLocation();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!hash || !scrollToSection(hash.slice(1), 'auto')) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  // Subtle fade-and-slide-in on scroll. Content stays visible without JS.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const selector = ".light-heading, .ecosystem-card, .ecosystem-hub, .light-service-card, .light-industry-grid a, .light-reason-grid article, .light-process li, .light-values article, .about-intro > *, .light-conversion .light-shell > *";
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(selector).forEach((el) => {
      const index = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // A soft layer slides off each section as it enters, in the scroll direction.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    let lastY = window.scrollY;
    let direction = "down";
    const onScroll = () => { direction = window.scrollY >= lastY ? "down" : "up"; lastY = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.curtain = direction;
        entry.target.classList.add("curtain-open");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("main section.light-section, section.light-section").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
      el.classList.add("curtain");
      io.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      {/* Previous home page, kept reachable but hidden from search engines. */}
      <Seo
        title="Custom Software, ERP & Digital Solutions"
        description="YarrowTech builds custom software, ERP systems, and digital products for education, retail, food & beverage, and sports businesses — from web apps to full-scale enterprise platforms."
        path="/home-previous"
        noindex
      />
      <Home2Hero />
      <Home2Products />
      <Home2Services />
      <Industries />
      <Reasons />
      <Home2Expertise />
      <Process />
      <Home2About />
      <Home2FAQ />
      <Conversion />
      <Home2Footer />
    </>
  );
}
