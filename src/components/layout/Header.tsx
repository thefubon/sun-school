import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { organization } from '../../data/organization'
import { Logo } from '../ui/Logo'
import { nbspDeep } from '../../utils/nbsp'

const navLinks = nbspDeep([
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О нас' },
  { to: '/programs', label: 'Программы' },
  { to: '/team', label: 'Педагоги' },
  { to: '/contacts', label: 'Контакты' },
])

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 xl:px-8">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3 py-2 fl-text-sm/base font-semibold transition-colors ${
                  isActive
                    ? 'bg-sun-teal-light text-sun-teal-dark'
                    : 'text-sun-muted hover:bg-gray-50 hover:text-sun-dark'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <a
            href={organization.phoneHref}
            className="flex items-center gap-2 whitespace-nowrap fl-text-sm/base font-bold text-sun-teal-dark transition-colors hover:text-sun-dark"
          >
            <Phone className="h-4 w-4 shrink-0" />
            {organization.phone}
          </a>
          <Link
            to="/contacts"
            className="whitespace-nowrap rounded-full bg-sun-orange px-4 py-2.5 fl-text-sm/base font-bold text-white shadow-md shadow-sun-orange/20 transition-all hover:-translate-y-0.5 hover:bg-[#e88a3d]"
          >
            Записаться
          </Link>
        </div>

        <button
          type="button"
          className="shrink-0 rounded-xl p-2 text-sun-dark xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white xl:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-body font-semibold ${
                      isActive
                        ? 'bg-sun-teal-light text-sun-teal-dark'
                        : 'text-sun-muted'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={organization.phoneHref}
                className="mt-2 flex items-center gap-2 rounded-2xl bg-sun-teal-light px-4 py-3 font-bold text-sun-teal-dark"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {organization.phone}
              </a>
              <Link
                to="/contacts"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-sun-orange px-4 py-3 text-center font-bold text-white"
              >
                Записаться
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
