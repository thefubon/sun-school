'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from '@/components/ui/icons'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from '@/components/ui/Logo'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { MenuLink } from '@/components/ui/MenuLink'
import { Button } from '@/components/ui/Button'
import { FollowEyes } from '@/components/ui/FollowEyes'
import { nbspDeep } from '@/utils/nbsp'

const navLinks = nbspDeep([
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'Сведения об организации' },
  { href: '/programs', label: 'Программы' },
  { href: '/team', label: 'Педагоги' },
  { href: '/visit', label: 'Родителям' },
  { href: '/contacts', label: 'Контакты' },
])

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const html = document.documentElement
    if (open) {
      html.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      html.style.overflow = ''
      document.body.style.overflow = ''
    }
    return () => {
      html.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b border-gray-100 bg-white shadow-xl shadow-foreground/5 xl:relative xl:sticky xl:top-0 ${open ? 'max-xl:hidden' : ''}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 xl:px-8 xl:py-4">
          <TransitionLink href="/" className="inline-flex shrink-0 items-center">
            <Logo className="xl:h-11" />
          </TransitionLink>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <MenuLink key={link.href} href={link.href} active={active} variant="desktop">
                  {link.label}
                </MenuLink>
              )
            })}
          </nav>

          <div className="hidden shrink-0 xl:flex">
            <Button href="/contacts" size="header" className="gap-2 pl-4 pr-3.5">
              Записаться
              <FollowEyes />
            </Button>
          </div>

          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <Button href="/contacts" size="header">
              Записаться
            </Button>
            <Button
              variant="soft-teal"
              size="compact"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            >
              Меню
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Закрыть меню"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-sun-dark/30 xl:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="fixed inset-x-0 top-0 z-50 overflow-hidden border-b border-gray-100 bg-white shadow-xl shadow-foreground/5 xl:hidden"
            >
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
                <TransitionLink href="/" className="inline-flex shrink-0 items-center" onClick={() => setOpen(false)}>
                  <Logo className="xl:h-11" />
                </TransitionLink>
                <button
                  type="button"
                  className="shrink-0 rounded-xl p-2 text-sun-dark"
                  onClick={() => setOpen(false)}
                  aria-label="Закрыть меню"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-5 sm:px-6">
                {navLinks.map((link) => {
                  const active = isActivePath(pathname, link.href)
                  return (
                    <MenuLink
                      key={link.href}
                      href={link.href}
                      active={active}
                      variant="mobile"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </MenuLink>
                  )
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
