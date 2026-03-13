import React from 'react';

const Footer = () => {
  return (
    <footer className="finvesto-footer">
      <div className="section-inner">
        <div className="row">
          {/* LEFT COLUMN */}
          <div className="col-lg-5 footer-left">
            <img src="/src/assets/logo.png" className="footer-logo" alt="Finvesto" />
            <p className="footer-text">
              We design APIs keeping both, the customer and the end user in
              mind. This customer first approach
            </p>
            <button className="expert-btn-footer">
              Talk to an expert
              <img src="/src/assets/call-black.png" className="call-icon" alt="" />
            </button>
            <div className="contact-title">Contact Investo team</div>
            <div className="contact-row">
              <div className="contact-item">
                <img src="/src/assets/mail.png" className="call-icon" alt="" />
                hello@investo.com
              </div>
              <div className="divider"></div>
              <div className="contact-item">
                <img src="/src/assets/phone.png" className="call-icon" alt="" />
                +9197233 69753
              </div>
            </div>
          </div>

          {/* APIs */}
          <div className="col-lg-2 col-md-4 footer-links">
            <h6>APIs</h6>
            <ul>
              <li>Transactions</li>
              <li>Investor Reporting</li>
            </ul>
          </div>

          {/* USE CASES */}
          <div className="col-lg-2 col-md-4 footer-links">
            <h6>Use cases</h6>
            <ul>
              <li>Conversion</li>
              <li>Retention</li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div className="col-lg-3 col-md-4 footer-links">
            <h6>Resources</h6>
            <ul>
              <li>Blog</li>
              <li>Privacy policy</li>
              <li>Terms and conditions</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;