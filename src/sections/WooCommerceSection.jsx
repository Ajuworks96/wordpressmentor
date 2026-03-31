import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

export default function WooCommerceSection() {
  return (
    <SectionContainer id="woocommerce">
      <FadeUp>
        <div className="slide-badge">Module 28</div>
        <span className="section-badge">
          Section 28 — E-Commerce
        </span>
        <h2 className="section-title">Selling Online with <span className="white-text">WooCommerce</span></h2>
        <p className="section-subtitle">
          If you want to sell products (physical or digital downloads), WooCommerce is the free industry standard plugin. It instantly transforms your basic WordPress site into a fully-fledged online store.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage 
          src="/images/wp_woo.png" 
          alt="WooCommerce Add Product" 
          label="Products > Add New - Setting Regular vs Sale Price"
        />
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>Core Components Required to Sell</h3>
        <div className="step-list">
          <div className="step-item">
            <div className="step-number">01</div>
            <div className="step-content"><h4>Product Creation</h4><p>Set a Title, Description, Featured Image, pricing structure, and Inventory tracking logic.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">02</div>
            <div className="step-content"><h4>Payment Gateways</h4><p>Connect Stripe, PayPal, or Razorpay (India) so you can actually capture customer credit cards via API safely.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">03</div>
            <div className="step-content"><h4>Shipping Zones</h4><p>Define logic like "Free Shipping over $100" or local pickup limits based on zip code and weight calculations.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">04</div>
            <div className="step-content"><h4>Order Management</h4><p>View new orders, change their status to "Processing" to "Complete" to automatically email the customer their receipts.</p></div>
          </div>
        </div>
      </FadeUp>

    </SectionContainer>
  );
}
