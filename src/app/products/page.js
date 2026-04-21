'use client';

import { useMemo, useState } from 'react';
import { FaMinus, FaPlus, FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import './products.css';

const products = [
  {
    id: 1,
    name: 'Galaxy Z Fold7',
    category: 'Mobile',
    price: 3299,
    description: 'Premium foldable smartphone for multitasking and productivity.',
  },
  {
    id: 2,
    name: 'Galaxy Tab S11',
    category: 'Tablets',
    price: 1199,
    description: 'High-performance tablet for creative and business workflows.',
  },
  {
    id: 3,
    name: 'QLED 4K TV',
    category: 'TV & AV',
    price: 1699,
    description: 'Cinematic picture quality with premium smart features.',
  },
  {
    id: 4,
    name: 'Supply Chain ERP Suite',
    category: 'Enterprise',
    price: 899,
    description: 'Real-time inventory, analytics, and workflow automation tools.',
  },
  {
    id: 5,
    name: 'Front-load Washer & Dryer',
    category: 'Home Appliances',
    price: 1499,
    description: 'Energy-efficient smart laundry solution for modern homes.',
  },
  {
    id: 6,
    name: 'Q-Series Soundbar',
    category: 'Audio',
    price: 799,
    description: 'Immersive surround sound with Dolby Atmos support.',
  },
];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cart, setCart] = useState({});
  const [formData, setFormData] = useState({
    companyName: '',
    fullName: '',
    contactEmail: '',
    productInterest: '',
    industry: '',
    message: '',
  });

  const filteredProducts = useMemo(() => {
    const key = search.trim().toLowerCase();
    if (!key) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(key) ||
        p.category.toLowerCase().includes(key) ||
        p.description.toLowerCase().includes(key)
    );
  }, [search]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      products.reduce((sum, product) => {
        const qty = cart[product.id] || 0;
        return sum + qty * product.price;
      }, 0),
    [cart]
  );

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login request submitted for ${email}`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully.');
  };

  return (
    <PageTransition>
      <section className="products-header">
        <div className="container">
          <ScrollReveal>
            <span className="badge-custom products-badge">Products</span>
            <h1 className="products-title">Explore Products, Cart & Checkout Flow</h1>
            <p className="products-subtitle">
              Search products, login, add quantities with + and -, and submit your
              product enquiry form from one page.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container products-layout">
          <div className="products-main">
            <ScrollReveal>
              <div className="products-toolbar">
                <div className="products-search">
                  <FaSearch />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="products-cart-badge">
                  <FaShoppingCart />
                  <span>{cartCount} items</span>
                </div>
              </div>
            </ScrollReveal>

            <div className="products-grid">
              {filteredProducts.map((product, i) => (
                <ScrollReveal key={product.id} animation="fadeUp" delay={i * 0.08}>
                  <article className="product-card">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-footer">
                      <strong>${product.price.toLocaleString()}</strong>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(product.id, -1)} aria-label="Decrease">
                          <FaMinus />
                        </button>
                        <span>{cart[product.id] || 0}</span>
                        <button onClick={() => updateQty(product.id, 1)} aria-label="Increase">
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <aside className="products-sidebar">
            <ScrollReveal animation="fadeRight">
              <div className="panel-card">
                <h3><FaUser /> Login</h3>
                <form onSubmit={handleLoginSubmit} className="panel-form">
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-primary-custom">Login</button>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fadeRight" delay={0.1}>
              <div className="panel-card">
                <h3><FaShoppingCart /> Cart Summary</h3>
                <p className="cart-meta">Selected items: {cartCount}</p>
                <p className="cart-total">Total: ${cartTotal.toLocaleString()}</p>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </section>

      <section className="section-padding bg-secondary-custom">
        <div className="container">
          <ScrollReveal>
            <h2 className="enquiry-title">Product Enquiry Form</h2>
          </ScrollReveal>
          <ScrollReveal animation="fadeUp" delay={0.1}>
            <form className="enquiry-form" onSubmit={handleFormSubmit}>
              <input
                type="text"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={(e) => setFormData((s) => ({ ...s, companyName: e.target.value }))}
                required
              />
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData((s) => ({ ...s, fullName: e.target.value }))}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.contactEmail}
                onChange={(e) => setFormData((s) => ({ ...s, contactEmail: e.target.value }))}
                required
              />
              <input
                type="text"
                placeholder="Product Interest"
                value={formData.productInterest}
                onChange={(e) => setFormData((s) => ({ ...s, productInterest: e.target.value }))}
                required
              />
              <input
                type="text"
                placeholder="Company Industry"
                value={formData.industry}
                onChange={(e) => setFormData((s) => ({ ...s, industry: e.target.value }))}
                required
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData((s) => ({ ...s, message: e.target.value }))}
                required
              />
              <button type="submit" className="btn-primary-custom">Submit Enquiry</button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
