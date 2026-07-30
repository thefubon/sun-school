import { ContactsPage } from '@/views/ContactsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { createMetadata } from '@/lib/metadata'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '@/data/seo'

export const metadata = createMetadata(pagesSeo.contacts)

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Контакты', path: '/contacts' },
          ]),
        ]}
      />
      <ContactsPage />
    </>
  )
}
