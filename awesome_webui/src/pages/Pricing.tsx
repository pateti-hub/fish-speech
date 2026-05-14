import React, { useState } from 'react';
import { Check, X, Zap } from 'lucide-react';
import '../styles/Pricing.css';

interface PricingTier {
  name: string;
  price: number;
  subtitle: string;
  description: string;
  features: {
    name: string;
    included: boolean;
  }[];
  highlighted?: boolean;
  cta: string;
}

const PricingPage: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const pricingTiers: PricingTier[] = [
    {
      name: 'Starter',
      price: 0,
      subtitle: '/month',
      description: 'Perfect for trying out SpeechAI',
      features: [
        { name: '1,000 characters/month', included: true },
        { name: '5 premium voices', included: true },
        { name: 'MP3 & WAV export', included: true },
        { name: 'Basic audio quality', included: true },
        { name: 'Community support', included: true },
        { name: 'API access', included: false },
        { name: 'Batch processing', included: false },
        { name: 'Custom voices', included: false },
      ],
      cta: 'Get Started',
    },
    {
      name: 'Pro',
      price: billingPeriod === 'monthly' ? 29 : 290,
      subtitle: billingPeriod === 'monthly' ? '/month' : '/year',
      description: 'For creators and developers',
      features: [
        { name: '100,000 characters/month', included: true },
        { name: '50+ premium voices', included: true },
        { name: 'All export formats', included: true },
        { name: 'High audio quality', included: true },
        { name: 'Priority support', included: true },
        { name: 'API access', included: true },
        { name: 'Batch processing', included: true },
        { name: 'Custom voices', included: false },
      ],
      highlighted: true,
      cta: 'Start Free Trial',
    },
    {
      name: 'Enterprise',
      price: null,
      subtitle: '',
      description: 'For large-scale applications',
      features: [
        { name: 'Unlimited characters', included: true },
        { name: 'All voices + custom', included: true },
        { name: 'All export formats', included: true },
        { name: 'Premium audio quality', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'API access with priority', included: true },
        { name: 'Advanced batch processing', included: true },
        { name: 'Custom voice training', included: true },
      ],
      cta: 'Contact Sales',
    },
  ];

  const comparisonFeatures = [
    'Character limit',
    'Voice options',
    'Export formats',
    'Audio quality',
    'Support',
    'API access',
    'Batch processing',
    'Custom voices',
    'SLA guarantee',
    'Custom integration',
  ];

  return (
    <div className="pricing-page">
      {/* Header */}
      <section className="pricing-header">
        <h1>Simple, Transparent Pricing</h1>
        <p>Choose the perfect plan for your needs. Always affordable, never hidden fees.</p>
        
        {/* Billing Toggle */}
        <div className="billing-toggle">
          <button
            className={`toggle-btn ${billingPeriod === 'monthly' ? 'active' : ''}`}
            onClick={() => setBillingPeriod('monthly')}
          >
            Monthly
          </button>
          <button
            className={`toggle-btn ${billingPeriod === 'yearly' ? 'active' : ''}`}
            onClick={() => setBillingPeriod('yearly')}
          >
            Yearly
            <span className="save-badge">Save 17%</span>
          </button>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-cards">
        {pricingTiers.map((tier, index) => (
          <div
            key={index}
            className={`pricing-card ${tier.highlighted ? 'highlighted' : ''}`}
          >
            <div className="card-header">
              <h3>{tier.name}</h3>
              <p className="description">{tier.description}</p>
            </div>

            <div className="price-section">
              {tier.price !== null ? (
                <>
                  <span className="price">${tier.price}</span>
                  <span className="period">{tier.subtitle}</span>
                </>
              ) : (
                <span className="price custom">Custom</span>
              )}
            </div>

            <button className={`cta-btn ${tier.highlighted ? 'primary' : 'secondary'}`}>
              {tier.highlighted && <Zap size={18} />}
              {tier.cta}
            </button>

            <div className="features-list">
              {tier.features.map((feature, i) => (
                <div key={i} className="feature-item">
                  {feature.included ? (
                    <Check size={20} className="icon included" />
                  ) : (
                    <X size={20} className="icon excluded" />
                  )}
                  <span className={feature.included ? '' : 'disabled'}>
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Detailed Comparison */}
      <section className="comparison-section">
        <h2>Detailed Comparison</h2>
        
        <div className="comparison-table">
          <div className="table-header">
            <div className="feature-column">Feature</div>
            {pricingTiers.map((tier, i) => (
              <div key={i} className="tier-column">
                {tier.name}
              </div>
            ))}
          </div>

          {comparisonFeatures.map((feature, i) => (
            <div key={i} className="table-row">
              <div className="feature-column">{feature}</div>
              {pricingTiers.map((tier, j) => (
                <div key={j} className="tier-column">
                  {tier.features[i]?.included ? (
                    <Check size={20} className="icon included" />
                  ) : (
                    <X size={20} className="icon excluded" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-grid">
          <div className="faq-item">
            <h4>Can I upgrade or downgrade anytime?</h4>
            <p>Yes! You can change your plan at any time. Changes take effect at your next billing cycle.</p>
          </div>

          <div className="faq-item">
            <h4>What payment methods do you accept?</h4>
            <p>We accept all major credit cards, PayPal, and wire transfers for enterprise customers.</p>
          </div>

          <div className="faq-item">
            <h4>Is there a free trial?</h4>
            <p>Yes! Start with our Starter plan free. Pro plan includes a 14-day free trial.</p>
          </div>

          <div className="faq-item">
            <h4>What happens to unused characters?</h4>
            <p>Unused characters roll over to the next month (up to 3 months total) for paid plans.</p>
          </div>

          <div className="faq-item">
            <h4>Do you offer refunds?</h4>
            <p>We offer a 7-day money-back guarantee if you're not satisfied with our service.</p>
          </div>

          <div className="faq-item">
            <h4>How do I contact support?</h4>
            <p>All plans include email support. Pro and Enterprise get priority and phone support.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta">
        <div className="cta-content">
          <h2>Start creating amazing audio today</h2>
          <p>No credit card required. Start free and upgrade anytime.</p>
          <button className="primary-btn">Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
