import { TransitionLink } from '@/components/ui/TransitionLink'
import { Clock, MapPin, Phone } from '@/components/ui/icons'
import { organization } from '@/data/organization'
import { Logo } from '@/components/ui/Logo'
import { nbspDeep } from '@/utils/nbsp'
import { T } from '@/components/ui/T'

const footerLinks = nbspDeep([
  { href: '/about', label: 'Сведения об организации' },
  { href: '/programs', label: 'Образовательные программы' },
  { href: '/team', label: 'Педагогический состав' },
  { href: '/visit', label: 'Первое знакомство' },
  { href: '/play', label: 'Игра «Бюро находок»' },
  { href: '/contacts', label: 'Контакты' },
])

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-sun-dark text-white">
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-sun-teal/10 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-sun-orange/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="inverted" className="mb-4" />
            <p className="text-body leading-relaxed text-gray-300">
              <T>Sun School — место, где дети учатся с радостью, а родители доверяют профессионалам.</T>
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-green">Навигация</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className="text-body text-gray-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-orange">Контакты</h3>
            <ul className="space-y-3 text-body text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-teal" />
                {organization.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sun-teal" />
                <a
                  href={organization.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {organization.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun-teal" />
                <span>
                  <span className="block">{organization.schedule.days}:</span>
                  <span className="block">{organization.schedule.time}</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-body font-bold text-sun-lavender">Реквизиты</h3>
            <ul className="space-y-2 text-body text-gray-300">
              <li>{organization.shortName}</li>
              <li>ИНН: {organization.inn}</li>
              <li>ОГРНИП: {organization.ogrnip}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-caption text-gray-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Sun School. <T>Все права защищены.</T>
          </p>
          <p>
            <T>Сделано в</T>{' '}
            <a
              href="https://fubon.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition-colors hover:text-white"
            >
              FUBON
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
