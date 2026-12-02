import { organization } from './organization'
import { englishProgram } from './programs'
import { newGames } from './games'
import { assetUrl } from '@/utils/assetUrl'

export const siteConfig = {
  name: 'Sun Lilia',
  legalName: organization.fullName,
  defaultTitle: 'Sun Lilia — детский образовательный центр в Москве',
  titleSuffix: 'Sun Lilia',
  description:
    'Детский образовательный центр Sun Lilia на Филёвской в Москве. Развивающие программы, английский для дошкольников, опытные педагоги. Запись по телефону.',
  locale: 'ru_RU',
  language: 'ru',
  keywords: [
    'Sun Lilia',
    'детский образовательный центр Москва',
    'дошкольное образование',
    'развивающие программы для детей',
    'английский для дошкольников',
    'Филёвский парк',
    'детский центр Москва',
  ],
  ogImage: '/assets/images/sun-lilia-girl.webp',
  twitterCard: 'summary_large_image' as const,
  phone: organization.phone,
  address: organization.address,
  geo: {
    locality: 'Москва',
    region: 'Москва',
    country: 'RU',
  },
}

const defaultSiteUrl = 'https://sun-lilia.ru'

function normalizeSiteUrl(url: string) {
  return url.trim().replace(/\/$/, '')
}

const siteUrl = normalizeSiteUrl(
  (process.env.NEXT_PUBLIC_SITE_URL as string | undefined) ?? defaultSiteUrl,
)

export function getSiteUrl() {
  return siteUrl
}

export function getSiteHost() {
  return siteUrl.replace(/^https?:\/\//, '')
}

export function absoluteUrl(path: string) {
  const base = getSiteUrl()
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${assetUrl(normalized)}`
}

export function pageTitleWithSuffix(title: string) {
  return `${title} | ${siteConfig.titleSuffix}`
}

export interface PageSeo {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  type?: 'website' | 'article'
}

export const pagesSeo = {
  home: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    path: '/',
    keywords: siteConfig.keywords,
    image: siteConfig.ogImage,
  },
  about: {
    title: 'Сведения об организации, осуществляющей образовательную деятельность',
    description:
      'Сведения об организации, осуществляющей образовательную деятельность Sun Lilia: адрес на Филёвской в Москве, режим работы, реквизиты, учредитель и контакты.',
    path: '/about',
    keywords: [
      ...siteConfig.keywords,
      'основные сведения образовательной организации',
      'Sun Lilia реквизиты',
      'детский центр Филёвская',
    ],
  },
  programs: {
    title: 'Образовательные программы',
    description: `${englishProgram.title} — дополнительная программа для детей ${englishProgram.age}. ${englishProgram.duration}, ${englishProgram.hours}. Sun Lilia, Москва.`,
    path: '/programs',
    keywords: [
      ...siteConfig.keywords,
      'английский для начинающих',
      'дополнительная образовательная программа',
      'английский для дошкольников Москва',
      englishProgram.title,
    ],
    image: englishProgram.heroImage,
  },
  team: {
    title: 'Педагогический состав',
    description:
      'Педагогический состав Sun Lilia: опытные воспитатели, педагоги и психологи с профильным образованием. Заботливый подход к каждому ребёнку.',
    path: '/team',
    keywords: [
      ...siteConfig.keywords,
      'педагоги Sun Lilia',
      'воспитатели детского центра',
      'команда детского образовательного центра',
    ],
    image: '/assets/images/team-portraits/aliya.webp',
  },
  games: {
    title: 'Игровая комната для дошкольников',
    description: 'Семейные игры Sun Lilia. Считайте яблоки, узнавайте животных по-английски, открывайте парные карточки и разгадывайте записки.',
    path: '/games',
    image: '/assets/images/game-room-reader.webp',
  },
  play: {
    title: 'Бюро находок — игра для детей и родителей',
    description: 'Семейная игра Sun Lilia по темам английского для дошкольников. Читайте записки и помогайте игрушкам отыскать пропажу.',
    path: '/play',
  },
  visit: {
    title: 'Первое знакомство с центром',
    description: 'Подготовьтесь к знакомству с Sun Lilia. Выберите вопросы о группе, режиме и занятиях, сохраните список и договоритесь о встрече.',
    path: '/visit',
    image: '/assets/images/restored/about.webp',
  },
  contacts: {
    title: 'Контакты',
    description: `Контакты Sun Lilia: ${organization.address}. Телефон ${organization.phone}. ${organization.schedule.hours}. Запишитесь на консультацию.`,
    path: '/contacts',
    keywords: [
      ...siteConfig.keywords,
      'контакты Sun Lilia',
      'запись в детский центр Москва',
      'Sun Lilia телефон',
    ],
    image: '/assets/images/restored/gallery-outdoor.webp',
  },
} satisfies Record<string, PageSeo>

export const sitemapPaths = [
  ...Object.values(pagesSeo).map(page => page.path),
  ...newGames.map(game => `/games/${game.slug}`),
]

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/assets/logo.svg'),
    image: absoluteUrl(siteConfig.ogImage),
    telephone: organization.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2-я Филевская, 10',
      addressLocality: siteConfig.geo.locality,
      addressRegion: siteConfig.geo.region,
      postalCode: '121096',
      addressCountry: siteConfig.geo.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    areaServed: {
      '@type': 'City',
      name: 'Москва',
    },
  }
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: absoluteUrl('/'),
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/assets/logo.svg'),
      },
    },
  }
}

export function buildCourseJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: englishProgram.title,
    description: englishProgram.goal,
    provider: {
      '@type': 'EducationalOrganization',
      name: siteConfig.name,
      url: absoluteUrl('/'),
    },
    educationalLevel: englishProgram.level,
    timeRequired: englishProgram.duration,
    image: absoluteUrl(englishProgram.heroImage),
    url: absoluteUrl('/programs'),
    inLanguage: 'ru',
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'student',
      audienceType: englishProgram.age,
    },
  }
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
