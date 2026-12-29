import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <Link to="/" className="nav__mark" aria-label="Ridham Patel, home" onClick={() => setOpen(false)}>44</Link>

        <nav id="site-nav" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>

        <button
          type="button" className="icon-btn nav__menu"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
