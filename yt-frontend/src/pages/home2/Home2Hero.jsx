import React from "react";
import HeroImg from "../../assets/result.webp";
import { scrollToSection } from "../../utils/sectionNavigation";
import { ArrowDown } from "lucide-react";

export default function Home2Hero() {
  return (
    <section id="home" className="light-hero editorial-hero">
      <div className="light-shell hero-layout">
        <div>
          <div className="editorial-meta"><span className="editorial-status"><i />Now booking projects</span><span className="editorial-eyebrow">Product studio · Engineering partner</span></div>
          <h1><span>We engineer</span><br /><em className="serif-accent">software</em><br />that matters<span className="copper-dot">.</span></h1>
          <p className="light-lead">YarrowTech designs, builds and scales digital products — from our own platforms to custom software, cloud and AI solutions for teams that refuse to stand still.</p>
          <div className="light-actions">
            <a className="light-button" href="#products" onClick={e => { e.preventDefault(); scrollToSection("products"); }}>Explore our products <span aria-hidden="true">↗</span></a>
            <button type="button" className="light-button light-button-outline" onClick={() => window.openFreeTrialModal?.()}>Start a project</button>
          </div>
          <div className="editorial-scroll"><span>Est. 2016</span><span>Move your cursor ↗</span></div>
        </div>
        <figure className="light-hero-visual">
          <img src={HeroImg} alt="YarrowTech software displayed on a laptop, tablet and phone" width="1120" height="696" fetchPriority="high" />
          <button type="button" className="editorial-scroll-badge" onClick={() => scrollToSection("products")} aria-label="Scroll to products"><span>SCROLL TO EXPLORE · YARROWTECH · </span><b><ArrowDown size={18} aria-hidden="true" /></b></button>
        </figure>
      </div>
      <div className="editorial-marquee" aria-label="Capabilities"><span>Product engineering</span><i>✦</i><span>Cloud &amp; DevOps</span><i>✦</i><span>Data &amp; AI</span><i>✦</i><span>UX &amp; product design</span><i>✦</i><span>SaaS platforms</span></div>
    </section>
  );
}
