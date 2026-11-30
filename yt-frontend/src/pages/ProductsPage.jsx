import React, { useEffect } from 'react';
import Seo from '../components/Seo';
import ProductsShowcase from './ProductsShowcase';

export default function ProductsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="products-main">
      <Seo
        title="Our Software Products"
        description="Explore YarrowTech software for education, retail, food and beverage, and sports management."
        path="/products"
      />
      <ProductsShowcase />
    </main>
  );
}
