import { AboutPage } from '@/views/AboutPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { createMetadata } from '@/lib/metadata'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '@/data/seo'

export const metadata = createMetadata(pagesSeo.about)

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Сведения об организации', path: '/about' },
          ]),
        ]}
      />
      <AboutPage />
    </>
  )
}
