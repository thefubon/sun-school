'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { organization } from '@/data/organization'
import { Logo } from '@/components/ui/Logo'
import { nbspDeep } from '@/utils/nbsp'

const navLinks = nbspDeep([
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'О нас' },
  { href: '/programs', label: 'Программы' },
  { href: '/team', label: 'Педагоги' },
  { href: '/contacts', label: 'Контакты' },
])

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 xl:px-8">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 fl-text-sm/base font-semibold transition-colors ${
                  active
                    ? 'bg-sun-teal-light text-sun-teal-dark'
                    : 'text-sun-muted hover:bg-gray-50 hover:text-sun-dark'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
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
            href="/contacts"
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
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-body font-semibold ${
                      active ? 'bg-sun-teal-light text-sun-teal-dark' : 'text-sun-muted'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <a
                href={organization.phoneHref}
                className="mt-2 flex items-center gap-2 rounded-2xl bg-sun-teal-light px-4 py-3 font-bold text-sun-teal-dark"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {organization.phone}
              </a>
              <Link
                href="/contacts"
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
