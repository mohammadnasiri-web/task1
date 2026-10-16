import { useState } from 'react'
import logo from '../assets/logo-clean.png'

const links = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#help', label: 'Help' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo">
          <img src={logo} alt="LaslesVPN" />
        </a>

        <nav className={`header__nav ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="header__actions header__actions--mobile">
            <a href="#signin" className="header__signin">
              Sign In
            </a>
            <a href="#signup" className="btn btn-signup">
              Sign Up
            </a>
          </div>
        </nav>

        <div className="header__actions header__actions--desktop">
          <a href="#signin" className="header__signin">
            Sign In
          </a>
          <a href="#signup" className="btn btn-signup">
            Sign Up
          </a>
        </div>

        <button
          className={`header__burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
