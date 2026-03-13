import React, { useState } from 'react';

const tabs = [
  'Customer management',
  'Financial planning',
  'Customer engagement',
  'Communication tools',
];

const featureCards = [
  { icon: '/src/assets/user.png', title: 'User Management' },
  { icon: '/src/assets/sip.png', title: 'Sub-user management' },
  { icon: '/src/assets/sip.png', title: 'Goal planning' },
  { icon: '/src/assets/sip.png', title: 'Investment options' },
  { icon: '/src/assets/sip.png', title: 'Portfolio tracking' },
  { icon: '/src/assets/sip.png', title: 'Smart analytics' },
  { icon: '/src/assets/sip.png', title: 'Tax management' },
  { icon: '/src/assets/sip.png', title: 'Reports' },
  { icon: '/src/assets/sip.png', title: 'Support' },
];

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="features-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="features-header text-center">
          <h2>
            Explore our comprehensive<br />platform features
          </h2>
          <p>
            Effortlessly navigate the world of mutual fund investments with our
            innovative platform with cutting-edge tools and insights for
            smarter, more strategic investments.
          </p>
          <button className="expert-btn">
            Talk to an expert
            <img src="/src/assets/Vector.png" className="call-icon-white" alt="" />
          </button>
        </div>

        {/* TABS */}
        <div className="features-tabs-wrapper">
          <ul className="features-tabs">
            {tabs.map((tab, index) => (
              <React.Fragment key={tab}>
                <li
                  className={activeTab === index ? 'active' : ''}
                  onClick={() => setActiveTab(index)}
                >
                  {tab}
                </li>
                {index < tabs.length - 1 && <li className="divider"></li>}
              </React.Fragment>
            ))}
          </ul>
        </div>

        {/* FEATURE CARDS */}
        <div className="feature-cards">
          {featureCards.map((card) => (
            <div className="feature-card" key={card.title}>
              <div className="icon">
                <img src={card.icon} alt="" />
              </div>
              <h5>{card.title}</h5>
              <p>
                We design APIs keeping both, the customer and the end user in
                mind. This customer first approach.This customer first first This
                customer first approach.This
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;