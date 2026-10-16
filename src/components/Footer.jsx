import logo from '../assets/logo-clean.png'

const columns = [
  {
    title: 'Product',
    links: ['Download', 'Pricing', 'Locations', 'Server', 'Countries', 'Blog'],
  },
  {
    title: 'Engage',
    links: [
      'LaslesVPN ?',
      'FAQ',
      'Tutorials',
      'About Us',
      'Privacy Policy',
      'Terms of Service',
    ],
  },
  {
    title: 'Earn Money',
    links: ['Affiliate', 'Become Partner'],
  },
]

function Social({ children, label }) {
  return (
    <a href="#" className="footer__social" aria-label={label}>
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logo} alt="LaslesVPN" />
          <p>
            <strong>LaslesVPN</strong> is a private virtual network that has
            unique features and has high security.
          </p>
          <div className="footer__socials">
            <Social label="Facebook">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="#F53838">
                <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1z" />
              </svg>
            </Social>
            <Social label="Twitter">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="#F53838">
                <path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.6.8-2.5 1A3.9 3.9 0 0 0 12 8.9c0 .3 0 .6.1.9-3.2-.2-6-1.7-7.9-4.1-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.6A7.8 7.8 0 0 1 2 18.6a11 11 0 0 0 6 1.8c7.2 0 11.1-6 11.1-11.1v-.5c.8-.5 1.4-1.2 1.9-2z" />
              </svg>
            </Social>
            <Social label="Instagram">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#F53838" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="#F53838" stroke="none" />
              </svg>
            </Social>
          </div>
          <p className="footer__copy">©2020LaslesVPN</p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="footer__col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
