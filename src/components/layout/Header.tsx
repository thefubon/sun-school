'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Home, Compass, BookOpen, Puzzle, Users, Heart, MapPin, Menu, X } from '@/components/ui/icons'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from '@/components/ui/Logo'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { Button } from '@/components/ui/Button'
import { FollowEyes } from '@/components/ui/FollowEyes'

const navLinks = [
  { href: '/', label: 'Главная', icon: Home },
  { href: '/about', label: 'О центре', icon: Compass },
  { href: '/programs', label: 'Программы', icon: BookOpen },
  { href: '/games', label: 'Игры', icon: Puzzle },
  { href: '/team', label: 'Педагоги', icon: Users },
  { href: '/visit', label: 'Родителям', icon: Heart },
  { href: '/contacts', label: 'Контакты', icon: MapPin },
]

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (pathname === '/play') return href === '/games'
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
        className={`fixed inset-x-0 top-0 z-[60] border-b border-[#f0eef2] bg-white lg:sticky lg:top-0 lg:px-[clamp(16px,3.2vw,52px)] ${open ? 'max-lg:hidden' : ''}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-0 lg:py-2">
          <TransitionLink href="/" className="inline-flex shrink-0 items-center">
            <Logo className="lg:h-11" />
          </TransitionLink>

          <nav aria-label="Основное меню" className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex xl:gap-4">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <TransitionLink key={link.href} href={link.href} aria-current={active ? 'page' : undefined}
                  className="group grid min-w-16 justify-items-center gap-1 rounded-xl px-1 py-1 text-sm font-bold text-sun-dark">
                  <span className={`grid h-8 w-14 place-items-center rounded-full ${active ? 'bg-brand-yellow' : 'group-hover:bg-[#f4f2f6]'}`}>
                    <link.icon className={active && link.href === '/' ? 'size-5 fill-current' : 'size-5'} strokeWidth={active ? 2 : 1.7} />
                  </span>
                  {link.label}
                </TransitionLink>
              )
            })}
          </nav>

          <div className="hidden shrink-0 lg:flex">
            <Button href="/contacts" size="header">
              Записаться
              <FollowEyes />
            </Button>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <span className="hidden min-[400px]:inline-flex"><Button href="/contacts" size="header">Записаться</Button></span>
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
              className="fixed inset-0 z-40 bg-sun-dark/30 lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto border-b border-[#f0eef2] bg-white lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
                <TransitionLink href="/" className="inline-flex shrink-0 items-center" onClick={() => setOpen(false)}>
                  <Logo className="lg:h-11" />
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
                    <TransitionLink key={link.href} href={link.href} onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined} className="flex items-center gap-3 rounded-2xl py-2 font-bold">
                      <span className={`grid h-8 w-12 place-items-center rounded-full ${active ? 'bg-brand-yellow' : 'bg-[#f7f6f8]'}`}>
                        <link.icon className="size-5" />
                      </span>
                      {link.label}
                    </TransitionLink>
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
