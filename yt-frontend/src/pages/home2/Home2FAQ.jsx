import React from "react";
import {
  Bot,
  Building2,
  ChartColumn,
  ChevronDown,
  CircleHelp,
  Cloud,
  CreditCard,
  Database,
  Gamepad2,
  GraduationCap,
  Headphones,
  Laptop,
  Layers,
  LayoutGrid,
  Network,
  Settings,
  ShoppingCart,
  Smartphone,
  Store,
  UtensilsCrossed,
  Users,
  Workflow,
} from "lucide-react";
const faqs = [
  {
    icon: Laptop,
    question: "What services does YarrowTech provide?",
    answer:
      "We provide website development, mobile app development, ERP systems, custom software, cloud solutions, backend engineering, UI/UX design, and AI-powered business systems.",
  },
  {
    icon: Layers,
    question: "Can you build a custom ERP for my business?",
    answer:
      "Yes. We build custom ERP platforms based on your workflow, including modules for clients, projects, payments, inventory, employees, reporting, and role-based dashboards.",
  },
  {
    icon: LayoutGrid,
    question: "Which products are available from YarrowTech?",
    answer:
      "Our product ecosystem includes EEC, ERETAILMS, EFNBMMS, and ESPORTM for education, retail, food and beverage, and sports management.",
  },
  {
    icon: Building2,
    question: "Can any business or organization use your products?",
    answer:
      "Yes. Our products are built for real business use and can be adapted for schools, retail stores, restaurants, food businesses, sports clubs, academies, and growing organizations.",
  },
  {
    icon: GraduationCap,
    question: "Who can use Electronic Educare?",
    answer:
      "Electronic Educare is useful for schools, colleges, coaching institutes, training centers, teachers, students, parents, and administrators who need one platform for learning and campus management.",
  },
  {
    icon: ShoppingCart,
    question: "Who can use ERETAILMS?",
    answer:
      "Retail shops, supermarkets, distributors, wholesalers, franchise stores, and product-based businesses can use it to manage inventory, billing, vendors, employees, and daily sales.",
  },
  {
    icon: UtensilsCrossed,
    question: "Who can use EFNBMMS?",
    answer:
      "Restaurants, cafes, cloud kitchens, bakeries, hotels, and food chains can use it to manage orders, inventory, kitchen workflows, menu operations, financial tracking, and ERP-level business visibility.",
  },
  {
    icon: Gamepad2,
    question: "Who can use ESPORTM?",
    answer:
      "ESPORTM is designed for sports academies, clubs, coaches, players, tournament organizers, and sports institutions that need player profiles, performance tracking, and data-driven management.",
  },
  {
    icon: Settings,
    question: "Can your products be customized for my company?",
    answer:
      "Yes. We can customize modules, dashboards, user roles, reports, branding, workflows, and integrations based on how your company operates.",
  },
  {
    icon: Cloud,
    question: "Can users access your products from anywhere?",
    answer:
      "Yes. Our products can be deployed as web-based platforms so authorized users can access them from office, home, or field locations using a secure login.",
  },
  {
    icon: Users,
    question: "Do your products support different user roles?",
    answer:
      "Yes. Products can include role-based access for admins, managers, staff, clients, students, parents, coaches, players, or other users depending on the product.",
  },
  {
    icon: ChartColumn,
    question: "Can reports and analytics be included in the products?",
    answer:
      "Yes. We can add dashboards, charts, financial summaries, attendance reports, inventory reports, performance analytics, and other business insights.",
  },
  {
    icon: CreditCard,
    question: "Can your products manage payments or invoices?",
    answer:
      "Yes. Payment tracking, invoice generation, due reminders, transaction history, and payment summaries can be added based on the product requirement.",
  },
  {
    icon: LayoutGrid,
    question: "Can we use only selected modules from a product?",
    answer:
      "Yes. You do not need to use every module. We can provide only the modules your organization needs and expand the system later when required.",
  },
  {
    icon: Database,
    question: "Can product data be migrated from our old system?",
    answer:
      "Yes. If you already have data in spreadsheets or another system, we can help migrate important records such as users, products, inventory, students, orders, or clients.",
  },
  {
    icon: Store,
    question: "Are your products suitable for small businesses?",
    answer:
      "Yes. Our products can be configured for small teams and growing businesses, then scaled with more users, branches, modules, and reports as operations expand.",
  },
  {
    icon: Network,
    question: "Can your products be used by multiple branches?",
    answer:
      "Yes. Multi-branch support can be added for schools, retail chains, restaurants, academies, and organizations that need centralized control with branch-level access.",
  },
  {
    icon: Smartphone,
    question: "Do you create both web and mobile applications?",
    answer:
      "Yes. We create responsive websites, web applications, admin portals, and mobile apps with a focus on performance, usability, and long-term scalability.",
  },
  {
    icon: Bot,
    question: "Can AI features be added to our software?",
    answer:
      "Yes. We can add AI-driven automation, analytics, chat support, recommendations, document processing, and smart workflow assistance depending on your business needs.",
  },
  {
    icon: Workflow,
    question: "How does the project development process work?",
    answer:
      "We start by understanding your requirements, then plan the features, design the user experience, develop the system, test it carefully, and support deployment.",
  },
  {
    icon: Headphones,
    question: "Do you provide support after project delivery?",
    answer:
      "Yes. We can provide maintenance, feature upgrades, bug fixes, performance improvements, hosting support, and ongoing technical guidance after launch.",
  },
];


export default function Home2FAQ() {
 const groups = [{name: 'Products', indices: [2,3,4,5,6,7,8,9,10,11,12,13,15,16]}, {name: 'Services', indices: [0,1,17,18,19]}, {name: 'Support', indices: [14,20]}];
 return <section id="faq" className="light-section light-faq"><div className="light-shell"><div className="light-heading"><p className="light-kicker">FAQ</p><h2>A little clarity before we begin</h2><p>Answers about products, services and ongoing support.</p></div><div className="light-faq-groups">{groups.map(group => <div key={group.name}><h3>{group.name}</h3>{group.indices.map(i => <details key={faqs[i].question}><summary>{faqs[i].question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{faqs[i].answer}</p></details>)}</div>)}</div></div></section>;
}
