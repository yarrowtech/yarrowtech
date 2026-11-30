import React from "react";
import { Link } from "react-router-dom";
import { Code, Cloud, Database, Bot, Globe, Smartphone } from "lucide-react";
import laptopImg from "../../assets/planlaptop.webp";
import mobileImg from "../../assets/mobile.webp";
import cloudImg from "../../assets/cloud.webp";
import backendImg from "../../assets/backend.webp";
import aiAgentImg from "../../assets/aiagent.webp";
import softwareImg from "../../assets/software.webp";
const services = [
  {
    title: "Web Development",
    slug: "web-development",
    description:
      "Building responsive, high-performance websites tailored to your business goals.",
    icon: Globe,
    image: laptopImg,
  },
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    description:
      "Creating cross-platform mobile applications with seamless user experiences.",
    icon: Smartphone,
    image: mobileImg,
  },
  {
    title: "Cloud Solutions",
    slug: "cloud-solutions",
    description:
      "Empowering businesses with scalable and secure cloud-based infrastructures.",
    icon: Cloud,
    image: cloudImg,
  },
  {
    title: "Backend Engineering",
    slug: "backend-engineering",
    description:
      "Designing robust APIs and database systems to power your applications.",
    icon: Database,
    image: backendImg,
  },
  {
    title: "AI Marketing Agents",
    slug: "ai-solutions",
    description:
      "Deploying intelligent AI agents that automate campaigns, content, and lead engagement to grow your brand.",
    icon: Bot,
    image: aiAgentImg,
  },
  {
    title: "Custom Software",
    slug: "custom-software-development",
    description:
      "Developing tailored software solutions to solve complex business challenges.",
    icon: Code,
    image: softwareImg,
  },
];

export default function Home2Services() {
return <section id="services" className="light-section light-services"><div className="light-shell"><div className="light-heading"><p className="light-kicker">Our services</p><h2>From your first idea to everyday use</h2><p>Choose the expertise your next project needs.</p></div><div className="light-service-grid">{services.map(({title, slug, description, icon: Icon, image}) => <details className="light-service-card" key={slug}><summary><Icon size={28} aria-hidden="true" /><span><h3>{title}</h3><small>Explore service</small></span><b aria-hidden="true">+</b></summary><div className="service-expanded"><p>{description}</p><img src={image} alt="" loading="lazy" /><Link to={`/services/${slug}`}>View service details<span className="sr-only">: {title}</span></Link></div></details>)}</div></div></section>;
}
