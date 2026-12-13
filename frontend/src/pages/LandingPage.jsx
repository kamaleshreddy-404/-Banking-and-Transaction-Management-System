import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';
import {
  ShieldCheck,
  ArrowRightLeft,
  Lock,
  Database,
  Cpu,
  Receipt,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  KeyRound,
  Layers,
  Server
} from 'lucide-react';

const LandingPage = () => {
  const scrollToFeatures = (e) => {
    e.preventDefault();
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Split Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-grid" aria-hidden="true" />
        <div className="container hero-split-container">
          <div className="hero-copy-col hero-animate-in">
            <div className="hero-badge">
              <ShieldCheck size={15} />
              <span>100% Simulated Core Banking Platform</span>
            </div>

            <h1 className="hero-title">
              Enterprise Banking Engine &amp;{' '}
              <span className="hero-title-highlight">Transaction Management</span>
            </h1>

            <p className="hero-subtitle">
              Engineered with Java 21, Spring Boot 3, and MySQL 8. Featuring immutable
              double-entry ledgering, deadlock-free pessimistic locking, and idempotent
              virtual financial operations.
            </p>

            <div className="hero-actions">
              <Link to="/login" className="btn btn-primary btn-lg">
                Explore Demo Banking <ArrowRight size={18} />
              </Link>
              <Link to="/demo-info" className="btn btn-secondary btn-lg">
                Demo Credentials &amp; Sandbox
              </Link>
              <a href="#features" onClick={scrollToFeatures} className="hero-text-link">
                View Features
              </a>
            </div>

            <div className="hero-metrics-grid">
              <div className="hero-metric-pill">
                <span className="stat-number">18</span>
                <span className="stat-label">Normalized DB Tables</span>
              </div>
              <div className="hero-metric-pill">
                <span className="stat-number">100%</span>
                <span className="stat-label">Double-Entry Reconciled</span>
              </div>
              <div className="hero-metric-pill">
                <span className="stat-number">ACID</span>
                <span className="stat-label">Pessimistic Row Locks</span>
              </div>
              <div className="hero-metric-pill">
                <span className="stat-number">0.00</span>
                <span className="stat-label">Real Financial Exposure</span>
              </div>
            </div>
          </div>

          {/* Interactive Fintech Console Illustration */}
          <div className="hero-visual-col" aria-label="Simulated Banking Interface Preview">
            <div className="hero-visual-stage">
              <div className="hero-visual-glow" aria-hidden="true" />

              {/* Primary Virtual Reserve Card */}
              <div className="hero-bank-card">
                <div className="bank-card-top">
                  <div className="bank-card-brand">
                    <BrandLogo size={32} showBadgeRing={false} />
                    <div>
                      <span className="bank-card-org">FINCORE RESERVE</span>
                      <span className="bank-card-type">Primary Virtual Savings</span>
                    </div>
                  </div>
                  <span className="bank-card-sim-pill">VIRTUAL ONLY</span>
                </div>

                <div className="bank-card-balance-block">
                  <span className="bank-card-bal-label">Available Simulated Balance</span>
                  <div className="bank-card-bal-value">₹ 97,500.00</div>
                </div>

                <div className="bank-card-bottom">
                  <div className="bank-card-meta">
                    <span className="bank-card-meta-label">ACCOUNT NUMBER</span>
                    <span className="bank-card-meta-val">ACC •••• 0001</span>
                  </div>
                  <div className="bank-card-meta">
                    <span className="bank-card-meta-label">LEDGER STATUS</span>
                    <span className="bank-card-status-dot">
                      <CheckCircle2 size={13} /> ACTIVE &amp; SYNCED
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Double-Entry Ledger Preview */}
              <div className="hero-ledger-card">
                <div className="hero-ledger-header">
                  <span className="hero-ledger-title">
                    <ArrowRightLeft size={14} /> Immutable Ledger Stream
                  </span>
                  <span className="hero-ledger-badge">Σ Debits = Σ Credits</span>
                </div>

                <div className="hero-ledger-list">
                  <div className="hero-ledger-row">
                    <div className="ledger-row-icon debit">
                      <ArrowUpRight size={15} />
                    </div>
                    <div className="ledger-row-info">
                      <strong>Transfer to Priya Patel</strong>
                      <span>TX-2026-1001 • Idempotent</span>
                    </div>
                    <div className="ledger-row-amt debit">
                      <strong>-₹1,500.00</strong>
                      <span>DEBIT</span>
                    </div>
                  </div>

                  <div className="hero-ledger-row">
                    <div className="ledger-row-icon credit">
                      <ArrowDownLeft size={15} />
                    </div>
                    <div className="ledger-row-info">
                      <strong>Simulated Payroll Credit</strong>
                      <span>TX-2026-0942 • Reconciled</span>
                    </div>
                    <div className="ledger-row-amt credit">
                      <strong>+₹25,000.00</strong>
                      <span>CREDIT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Lock Chip */}
              <div className="hero-lock-chip">
                <Lock size={14} />
                <span>Ordered Pessimistic Lock: min(A,B) → max(A,B)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atomic Transaction Pipeline */}
      <section className="workflow-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">ATOMIC TRANSACTION PIPELINE</span>
            <h2 className="section-heading">How Simulated Transfers Stay Consistent</h2>
            <p className="section-subtext">
              Every virtual transfer executes inside a single Spring <code>@Transactional</code> boundary with strict concurrency and audit safeguards.
            </p>
          </div>

          <div className="workflow-grid">
            <div className="workflow-step">
              <div className="workflow-step-num">01</div>
              <div className="workflow-step-icon"><KeyRound size={20} /></div>
              <h3>Authenticate &amp; Validate</h3>
              <p>Verifies JWT identity, source ownership, active account status, daily transfer limits, and idempotency key.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">02</div>
              <div className="workflow-step-icon"><Lock size={20} /></div>
              <h3>Ordered Row Locking</h3>
              <p>Acquires MySQL InnoDB <code>FOR UPDATE</code> locks in ascending account ID order to eliminate circular deadlocks.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">03</div>
              <div className="workflow-step-icon"><ArrowRightLeft size={20} /></div>
              <h3>Debit &amp; Credit Sync</h3>
              <p>Executes exact <code>DECIMAL(19,2)</code> balance adjustments atomically — rolling back completely on any failure.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">04</div>
              <div className="workflow-step-icon"><Receipt size={20} /></div>
              <h3>Ledger &amp; Voucher</h3>
              <p>Appends immutable DEBIT/CREDIT ledger entries, triggers notifications, logs audit trail, and generates a receipt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Highlights */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">PORTFOLIO HIGHLIGHTS</span>
            <h2 className="section-heading">Architected Like an Enterprise Core Bank</h2>
            <p className="section-subtext">
              Demonstrating production-grade Java full-stack engineering standards with clean separation of concerns.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-primary">
                <Database size={24} />
              </div>
              <h3>Immutable Double-Entry Ledger</h3>
              <p>
                Every simulated financial movement records synchronized DEBIT and CREDIT entries with strict running balance tracking, guaranteeing mathematical zero-discrepancy reconciliation.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon icon-success">
                <Lock size={24} />
              </div>
              <h3>Deadlock-Free Pessimistic Locking</h3>
              <p>
                Transfers acquire database row-level locks in strictly ordered account ID sequence (<code>min(A, B)</code> then <code>max(A, B)</code>), preventing circular database deadlocks under high concurrency.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon icon-warning">
                <ArrowRightLeft size={24} />
              </div>
              <h3>Idempotent Execution</h3>
              <p>
                Unique client-generated <code>Idempotency-Key</code> headers safeguard against network retries or accidental double-clicks, returning the existing transaction without duplicate balance deduction.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon icon-danger">
                <ShieldCheck size={24} />
              </div>
              <h3>Role-Based Access Control</h3>
              <p>
                Stateless JWT authentication with granular Spring Security 6 role authorization (<code>CUSTOMER</code> vs <code>ADMIN</code>), comprehensive audit logging, and BCrypt encrypted credentials.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon icon-primary">
                <Receipt size={24} />
              </div>
              <h3>Printable Vouchers &amp; Statements</h3>
              <p>
                Instant dynamic transaction receipts with unique reference numbers, masked beneficiary details, INR currency formatting, and CSV statement exports.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon icon-success">
                <Cpu size={24} />
              </div>
              <h3>Production Observability</h3>
              <p>
                Built-in Spring Boot Actuator health endpoints, HikariCP connection pool metrics, live audit logs, and a full administrator monitoring portal.
              </p>
            </div>
          </div>

          {/* Technology Stack Bar */}
          <div className="tech-stack-strip">
            <span className="tech-strip-label"><Layers size={15} /> Verified Tech Stack:</span>
            <div className="tech-pills">
              <span className="tech-pill">Java 21 LTS</span>
              <span className="tech-pill">Spring Boot 3.3</span>
              <span className="tech-pill">Spring Security + JWT</span>
              <span className="tech-pill">MySQL 8.4 (InnoDB)</span>
              <span className="tech-pill">Flyway Migrations</span>
              <span className="tech-pill">React 18 + Vite</span>
              <span className="tech-pill">JUnit 5 + Vitest</span>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Notice Banner */}
      <section className="safety-section">
        <div className="container">
          <div className="safety-card">
            <div className="safety-icon">
              <Server size={34} />
            </div>
            <div className="safety-content">
              <h3>Strict Educational &amp; Demonstration Sandbox</h3>
              <p>
                FinCore is an independent academic and portfolio project. It uses purely virtual currency, simulated accounts, and synthetic test identities. It has zero connectivity to real payment networks, UPI, cards, or banking institutions.
              </p>
            </div>
            <Link to="/login" className="btn btn-primary safety-cta">
              Launch Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
