import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import { services, industries, articles } from '../data/marketingContent';
import { products } from '../data/productData';
import './MarketingPage.css';

// Same photos as the service rows on the home page.
const photo = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;
const SERVICE_ART = {
  'web-development': photo('1517694712202-14dd9538aa97'),
  'mobile-app-development': photo('1552664730-d307ca884978'),
  'cloud-solutions': photo('1451187580459-43490279c0fa'),
  'backend-engineering': photo('1518770660439-4636190af475'),
  'ai-solutions': photo('1551288049-bebda4e38f71'),
  'custom-software-development': photo('1600880292203-757bb62b4baf'),
  'erp-development': photo('1460925895917-afdab827c52f'),
};

export default function MarketingPage() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const [group, slug] = pathname.split('/').filter(Boolean);
  const service = group === 'services' && services.find(item => item.slug === slug);
  const article = group === 'blog' && articles.find(item => item.slug === slug);
  const industry = group === 'industries' && industries.find(item => item.slug === slug);
  const product = industry && products.find(item => item.slug === industry.productSlug);
  const headings = { services: 'Software Development Services', products: 'Our Software Products', industries: 'Industry Software Solutions', blog: 'Software Planning Guides', 'case-studies': 'Case Studies', contact: 'Contact YarrowTech' };
  const valid = headings[group] && (!slug || service || article || industry);
  const title = service?.title || article?.title || industry?.title || headings[group] || 'Page Not Found';
  const descriptions = { services: 'Explore web, mobile, cloud, backend, AI, custom software and ERP development services from YarrowTech.', products: 'Explore YarrowTech software for education, retail, food and beverage, and sports management.', industries: 'Find YarrowTech software platforms for your industry and explore their capabilities.', blog: 'Practical guides to planning ERP projects and choosing business software.', 'case-studies': 'Learn about the availability of YarrowTech customer case studies and explore our product capabilities.', contact: 'Contact YarrowTech in Kolkata to discuss software development, ERP requirements or a product demonstration.' };
  const description = service?.description || article?.description || (product ? `Explore ${product.shortName} for your industry. ${product.description}` : descriptions[group]);
  const parentNames = { services: 'Services', products: 'Products', industries: 'Industries', blog: 'Blog', 'case-studies': 'Case Studies', contact: 'Contact' };
  const crumbs = slug ? [{ name: parentNames[group], path: `/${group}` }, { name: title, path: pathname }] : [{ name: title, path: pathname }];
  const sections = service?.sections || article?.sections;
  const cards = group === 'services' ? services : group === 'products' ? products : group === 'industries' ? industries : articles;
  const schema = service ? { '@type': 'Service', name: title, description, provider: { '@id': 'https://yarrowtech.in/#organization' }, url: `https://yarrowtech.in${pathname}` } : article ? { '@type': 'Article', headline: title, description, author: { '@type': 'Organization', name: 'YarrowTech', url: 'https://yarrowtech.in/' }, mainEntityOfPage: `https://yarrowtech.in${pathname}` } : undefined;

  // The last word of each title is set in the italic accent style.
  const words = (valid ? title : 'Page Not Found').split(' ');
  const lastWord = words.length > 1 ? words.pop() : '';

  return <main className="marketing-page">
    <Seo title={valid ? title : 'Page Not Found'} description={description} path={pathname} noindex={!valid || group === 'case-studies'} breadcrumbs={valid ? crumbs : undefined} schema={schema} />
    <div className="mk-wrap">
      {valid && <Breadcrumbs items={crumbs} />}
      <p className="mk-eyebrow">{parentNames[group] || 'Error 404'}</p>
      <h1>{words.join(' ')}{lastWord && <> <em>{lastWord}</em></>}</h1>
      {valid && <p className="marketing-intro">{description}</p>}
      {service && SERVICE_ART[service.slug] && <img className="marketing-hero-art" src={SERVICE_ART[service.slug]} alt="" width="1600" height="900" />}
      <div className="mk-body">
        {!valid ? <p>This page does not exist. <Link to="/">Go home</Link> or <Link to="/services">explore services</Link>.</p> : <>
          {sections && <div className="marketing-sections">{sections.map(([heading, body], i) => <section key={heading}><span className="marketing-step" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h2>{heading}</h2><p>{body}</p></section>)}</div>}
          {!slug && ['services', 'products', 'industries', 'blog'].includes(group) && <div className="marketing-grid">{cards.map((item, i) => <article key={item.slug}><span className="mk-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><div><h2><Link to={`/${group}/${item.slug}`}>{item.title || item.name}</Link></h2><p>{item.description || products.find(p => p.slug === item.productSlug)?.description}</p></div><span className="mk-arrow" aria-hidden="true">→</span></article>)}</div>}
          {product && <>
            <section className="mk-block"><h2>Software for your <em>operations</em></h2><p>{product.writeup}</p></section>
            <section className="mk-block"><h2>Who it <em>supports</em></h2><ul>{product.audience.map(text => <li key={text}>{text}</li>)}</ul></section>
            <section className="mk-block"><h2>Platform <em>capabilities</em></h2><div><ul>{product.features.map(text => <li key={text}>{text}</li>)}</ul><Link to={`/products/${product.slug}`}>Explore {product.shortName}</Link></div></section>
          </>}
          {group === 'case-studies' && <section className="mk-block"><h2>Customer <em>stories</em></h2><div><p>We have not published customer case studies here yet. To discuss a relevant workflow, explore our product capabilities or contact our team for a demonstration.</p><Link to="/products">Explore our products</Link></div></section>}
          {group === 'contact' && <>
            <dl className="mk-contact">
              <div><dt>Email</dt><dd><a href="mailto:yarrowtech@yarrowtech.in">yarrowtech@yarrowtech.in</a></dd></div>
              <div><dt>Phone</dt><dd><a href="tel:+916293764220">+91 6293764220</a></dd></div>
              <div><dt>Office</dt><dd>3A, Bertram St, Esplanade, Kolkata</dd></div>
            </dl>
            <p className="mk-related">Tell us about your current process, intended users and the problem you want to solve.</p>
          </>}
          {article && <p className="mk-related">Related service: <Link to={`/services/${article.serviceSlug}`}>{services.find(item => item.slug === article.serviceSlug).title}</Link></p>}
        </>}
      </div>
    </div>
    {valid && <section className="marketing-cta"><div className="mk-wrap"><h2>Discuss your <em>requirements</em></h2><p>Explore our platforms or arrange a demonstration with the YarrowTech team.</p><div className="mk-actions"><Link to="/request-demo">Request a demo</Link><Link to="/products">Explore products</Link></div></div></section>}
  </main>;
}
