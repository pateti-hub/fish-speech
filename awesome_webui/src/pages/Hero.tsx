import React from 'react';
import { ArrowRight, Zap, Volume2, Sparkles, Code, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';

const HeroPage: React.FC = () => {
  return (
    <div className="hero-page">
      {/* Main Hero Section */}
      <section className="hero-main">
        <div className="hero-background">
          <div className="gradient-sphere"></div>
          <div className="gradient-sphere-2"></div>
        </div>

        <div className="hero-container">
          <div className="hero-content-wrapper">
            <h1 className="hero-main-title">
              Lifelike Speech from Text
              <span className="gradient-text">Powered by AI</span>
            </h1>

            <p className="hero-description">
              Transform your text into natural-sounding speech in seconds. Perfect for content creators,
              developers, educators, and businesses worldwide.
            </p>

            <div className="hero-buttons">
              <Link to="/text-to-speech" className="primary-btn">
                Get Started
                <ArrowRight size={20} />
              </Link>
              <button className="secondary-btn">
                View Documentation
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">500K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">50+</span>
                <span className="stat-label">Languages</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-card">
              <Volume2 className="icon" />
              <span>Crystal Clear Audio</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need for professional text-to-speech</p>
        </div>

        <div className="features-grid">
          <FeatureCard
            icon={<Zap size={32} />}
            title="Ultra-Fast Generation"
            description="Generate speech in milliseconds with our optimized infrastructure"
          />
          <FeatureCard
            icon={<Volume2 size={32} />}
            title="Natural Voices"
            description="Choose from 50+ realistic voices across multiple languages"
          />
          <FeatureCard
            icon={<Sparkles size={32} />}
            title="Advanced Controls"
            description="Fine-tune speed, pitch, emotion, and speaking style"
          />
          <FeatureCard
            icon={<Code size={32} />}
            title="Developer Friendly"
            description="Simple REST API for seamless integration"
          />
          <FeatureCard
            icon={<Music size={32} />}
            title="Multiple Formats"
            description="Export as MP3, WAV, or stream directly"
          />
          <FeatureCard
            icon={<Sparkles size={32} />}
            title="Batch Processing"
            description="Process multiple texts simultaneously for efficiency"
          />
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="use-cases-section">
        <div className="section-header">
          <h2>Perfect For</h2>
          <p>Used by thousands of creators and organizations</p>
        </div>

        <div className="use-cases-grid">
          <UseCaseCard
            title="Content Creators"
            description="Add voiceovers to videos and podcasts without expensive recording equipment"
            image="👨‍💻"
          />
          <UseCaseCard
            title="Educators"
            description="Create engaging educational content with natural narration"
            image="📚"
          />
          <UseCaseCard
            title="E-Learning Platforms"
            description="Scale your courses with interactive voice narration"
            image="🎓"
          />
          <UseCaseCard
            title="Customer Service"
            description="Automate customer interactions with human-like responses"
            image="📞"
          />
          <UseCaseCard
            title="Accessibility"
            description="Make content accessible to visually impaired users"
            image="♿"
          />
          <UseCaseCard
            title="Marketing"
            description="Create compelling ads and promotional content quickly"
            image="📢"
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-preview-section">
        <div className="section-header">
          <h2>Simple, Transparent Pricing</h2>
          <p>Choose the perfect plan for your needs</p>
        </div>

        <div className="pricing-cards">
          <PricingCard
            title="Starter"
            price="Free"
            features={[
              '1,000 characters/month',
              '5 voices',
              'MP3 & WAV export',
              'Community support'
            ]}
          />
          <PricingCard
            title="Pro"
            price="$29"
            subtitle="/month"
            features={[
              '100,000 characters/month',
              'All 50+ voices',
              'Multiple formats',
              'Priority support',
              'Batch processing',
              'Custom voice settings'
            ]}
            highlighted
          />
          <PricingCard
            title="Enterprise"
            price="Custom"
            features={[
              'Unlimited characters',
              'Custom voices',
              'API access',
              'Dedicated support',
              'SLA guarantee',
              'Custom integrations'
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of users creating amazing content with AI-powered speech</p>
          <Link to="/text-to-speech" className="primary-btn large">
            Start Creating Now
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

interface UseCaseCardProps {
  title: string;
  description: string;
  image: string;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({ title, description, image }) => (
  <div className="use-case-card">
    <div className="use-case-image">{image}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

interface PricingCardProps {
  title: string;
  price: string;
  subtitle?: string;
  features: string[];
  highlighted?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ title, price, subtitle, features, highlighted }) => (
  <div className={`pricing-card ${highlighted ? 'highlighted' : ''}`}>
    <h3>{title}</h3>
    <div className="price">
      {price}
      {subtitle && <span className="subtitle">{subtitle}</span>}
    </div>
    <ul className="features-list">
      {features.map((feature, i) => (
        <li key={i}>
          <span className="checkmark">✓</span>
          {feature}
        </li>
      ))}
    </ul>
    <button className={`pricing-btn ${highlighted ? 'primary' : 'secondary'}`}>
      Get Started
    </button>
  </div>
);

export default HeroPage;
