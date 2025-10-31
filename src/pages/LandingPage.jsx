import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, CreditCard, TrendingUp, Lock, DollarSign, CheckCircle } from 'lucide-react'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <div className="navbar-brand d-flex align-items-center">
            <DollarSign size={32} className="text-primary me-2" />
            <span className="fw-bold fs-4">FinTech Platform</span>
          </div>
          <div>
            <button onClick={() => navigate('/login')} className="btn btn-outline-primary me-2">
              Login
            </button>
            <button onClick={() => navigate('/register')} className="btn btn-primary">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-primary text-white py-5" style={{ minHeight: '500px' }}>
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Banking, Insurance & Investments in One Place
              </h1>
              <p className="lead mb-4">
                Simplify your financial life with our integrated platform. 
                Manage accounts, policies, and investments seamlessly.
              </p>
              <div className="d-flex gap-3">
                <button onClick={() => navigate('/register')} className="btn btn-light btn-lg">
                  Open Free Account
                </button>
                <button onClick={() => navigate('/login')} className="btn btn-outline-light btn-lg">
                  Sign In
                </button>
              </div>
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0">
              <div className="bg-white rounded shadow-lg p-5 text-center">
                <DollarSign size={80} className="text-primary mb-3" />
                <h4 className="text-dark mb-3">Trusted by 10 Lakh+ Users</h4>
                <div className="row text-dark">
                  <div className="col-4">
                    <h3 className="text-primary">₹500Cr+</h3>
                    <small>Transactions</small>
                  </div>
                  <div className="col-4">
                    <h3 className="text-primary">50K+</h3>
                    <small>Active Policies</small>
                  </div>
                  <div className="col-4">
                    <h3 className="text-primary">99.9%</h3>
                    <small>Uptime</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5">Why Choose Us</h2>
            <p className="text-muted fs-5">Everything you need in one integrated platform</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm hover-card">
                <div className="card-body text-center p-4">
                  <CreditCard size={48} className="text-primary mb-3" />
                  <h5 className="fw-bold">Smart Banking</h5>
                  <p className="text-muted">
                    Multiple account types with instant transactions, real-time updates, and zero charges on basic banking
                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Zero Balance Accounts</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Instant Transfers</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />24/7 Access</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm hover-card">
                <div className="card-body text-center p-4">
                  <Shield size={48} className="text-success mb-3" />
                  <h5 className="fw-bold">Insurance Coverage</h5>
                  <p className="text-muted">
                    Comprehensive life, health, and auto insurance with quick claim processing and cashless facilities
                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Quick Claims Settlement</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Cashless Hospitals</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />IRDA Certified</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm hover-card">
                <div className="card-body text-center p-4">
                  <TrendingUp size={48} className="text-warning mb-3" />
                  <h5 className="fw-bold">Investment Tools</h5>
                  <p className="text-muted">
                    Portfolio management and trading capabilities with real-time analytics for wealth growth
                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Real-time Portfolio</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Low Brokerage</li>
                    <li className="mb-2"><CheckCircle size={16} className="text-success me-2" />Expert Advice</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold mb-4 display-6">Bank-Level Security</h2>
              <p className="text-muted mb-4">Your security is our top priority. We use industry-leading encryption and security measures to protect your data and transactions.</p>
              <ul className="list-unstyled">
                <li className="mb-3 d-flex align-items-start">
                  <Lock size={24} className="text-success me-3 flex-shrink-0" />
                  <div>
                    <strong>256-bit Encryption</strong>
                    <p className="text-muted mb-0">Military-grade encryption for all transactions</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <Lock size={24} className="text-success me-3 flex-shrink-0" />
                  <div>
                    <strong>IRDA & RBI Compliant</strong>
                    <p className="text-muted mb-0">Fully certified and regulated platform</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <Lock size={24} className="text-success me-3 flex-shrink-0" />
                  <div>
                    <strong>24/7 Fraud Monitoring</strong>
                    <p className="text-muted mb-0">Real-time detection and prevention</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-md-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className="bg-primary text-white rounded p-4 text-center">
                    <h1 className="display-4 fw-bold">10L+</h1>
                    <p className="mb-0">Trusted Users</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-success text-white rounded p-4 text-center">
                    <h1 className="display-4 fw-bold">₹500Cr</h1>
                    <p className="mb-0">Daily Transactions</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-warning text-white rounded p-4 text-center">
                    <h1 className="display-4 fw-bold">99.9%</h1>
                    <p className="mb-0">Uptime SLA</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-info text-white rounded p-4 text-center">
                    <h1 className="display-4 fw-bold">4.8★</h1>
                    <p className="mb-0">User Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center py-5">
          <h2 className="display-5 fw-bold mb-4">Ready to Get Started?</h2>
          <p className="lead mb-4">Join thousands of satisfied customers managing their finances with ease</p>
          <button onClick={() => navigate('/register')} className="btn btn-primary btn-lg">
            Open Your Account Now - It's Free!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5 className="mb-3">FinTech Platform</h5>
              <p className="text-muted">Your trusted partner for banking, insurance, and investments</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">&copy; 2025 FinTech Platform. All rights reserved.</p>
              <small className="text-muted">IRDA Reg No: XXXXX | RBI Authorized</small>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hover-card {
          transition: transform 0.3s ease;
        }
        .hover-card:hover {
          transform: translateY(-10px);
        }
      `}</style>
    </div>
  )
}

export default LandingPage;
