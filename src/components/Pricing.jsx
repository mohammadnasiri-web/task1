import premiumBox from '../assets/premium-clean.png'

const plans = [
  {
    name: 'Free Plan',
    price: 'Free',
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'No Traffic Logs',
      'Works on All Devices',
    ],
    featured: false,
  },
  {
    name: 'Standard Plan',
    price: '$9',
    period: '/ mo',
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'Yes Traffic Logs',
      'Works on All Devices',
      'Connect Anyware',
    ],
    featured: false,
  },
  {
    name: 'Premium Plan',
    price: '$12',
    period: '/ mo',
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'Yes Traffic Logs',
      'Works on All Devices',
      'Connect Anyware',
      'Get New Features',
    ],
    featured: true,
  },
]

function Check() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5L9.5 17L19 7.5"
        stroke="#2FAB73"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-desc">
            Let&apos;s choose the package that is best for you and explore it
            happily and cheerfully.
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`pricing__card ${plan.featured ? 'is-featured' : ''}`}
            >
              <div className="pricing__top">
                <img src={premiumBox} alt="" className="pricing__box" />
                <h3>{plan.name}</h3>
                <ul>
                  {plan.features.map((f) => (
                    <li key={f}>
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pricing__bottom">
                <p className="pricing__price">
                  {plan.price}
                  {plan.period && <span>{plan.period}</span>}
                </p>
                <a
                  href="#signup"
                  className={`btn btn-outline ${plan.featured ? 'active' : ''}`}
                >
                  Select
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
