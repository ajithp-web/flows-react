import React from 'react';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="row align-items-center">
            <div className="col-lg-8 col-md-12">
              <h2 className="cta-title">
                Connect the wealth creation and your customers with power of
                API's and White labelled platform.
              </h2>
              <p className="cta-subtitle">Transforming finance one connection at a time</p>
              <button className="cta-btn">
                Schedule a call
                <img src="/src/assets/call_icon.png" className="call-icon" alt="" />
              </button>
            </div>
          </div>
          <img src="/src/assets/cta-image.png" className="cta-graphic" alt="decorative graphic" />
        </div>
      </div>
    </section>
  );
};

export default CTA;