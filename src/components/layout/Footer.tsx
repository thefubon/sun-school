import { TransitionLink } from '@/components/ui/TransitionLink'
import { Clock, MapPin, Phone } from '@/components/ui/icons'
import { organization } from '@/data/organization'
import { Logo } from '@/components/ui/Logo'
import { FooterWordmark } from './FooterWordmark'
import { nbspDeep } from '@/utils/nbsp'
import { T } from '@/components/ui/T'

const footerLinks = nbspDeep([
  { href: '/about', label: 'Сведения об организации' },
  { href: '/programs', label: 'Образовательные программы' },
  { href: '/team', label: 'Педагогический состав' },
  { href: '/visit', label: 'Первое знакомство' },
  { href: '/games', label: 'Игровая комната' },
  { href: '/contacts', label: 'Контакты' },
])

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#efeaf2] bg-[#faf9fb] text-sun-dark">

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo className="mb-4" />
            <p className="text-body leading-relaxed text-sun-muted">
              <T>Детский сад и школа английского в Москве, на Филёвской.</T>
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-muted">Навигация</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className="text-body text-sun-muted transition-colors hover:text-sun-dark"
                  >
                    {link.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-muted">Контакты</h3>
            <ul className="space-y-3 text-body text-sun-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-muted" />
                {organization.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sun-muted" />
                <a
                  href={organization.phoneHref}
                  className="transition-colors hover:text-sun-dark"
                >
                  {organization.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun-muted" />
                <span>
                  <span className="block">{organization.schedule.days}:</span>
                  <span className="block">{organization.schedule.time}</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-muted">Реквизиты</h3>
            <ul className="space-y-2 text-body text-sun-muted">
              <li>{organization.shortName}</li>
              <li>ИНН: {organization.inn}</li>
              <li>ОГРНИП: {organization.ogrnip}</li>
            </ul>
          </div>
        </div>

        <FooterWordmark />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#e0dbe3] pt-8 text-caption text-sun-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Sun Lilia. <T>Все права защищены.</T>
          </p>
          <p>
            <T>Сделано в</T>{' '}
            <a
              href="https://fubon.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition-colors hover:text-sun-dark"
            >
              FUBON
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
