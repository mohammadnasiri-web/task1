import illustration from '../assets/illustration-2-clean.png'

const features = [
  'Powerfull online protection.',
  'Internet without borders.',
  'Supercharged VPN.',
  'No specific time limits.',
  'No specific time limits.',
  'No specific time limits.',
]

function CheckIcon() {
  return (
    <svg className="check-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#2FAB73" />
      <path
        d="M5.5 10.2L8.4 13.1L14.5 7"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container features__inner">
        <div className="features__media">
          <img src={illustration} alt="Happy user with LaslesVPN" />
        </div>
        <div className="features__content">
          <h2 className="section-title">
            We Provide Many Features You Can Use
          </h2>
          <p className="section-desc">
            You can explore the features that we provide with fun and have their
            own functions each feature.
          </p>
          <ul className="features__list">
            {features.map((item, index) => (
              <li key={`${item}-${index}`}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
