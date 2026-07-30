import { TeamPage } from '@/views/TeamPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { createMetadata } from '@/lib/metadata'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '@/data/seo'

export const metadata = createMetadata(pagesSeo.team)

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Педагогический состав', path: '/team' },
          ]),
        ]}
      />
      <TeamPage />
    </>
  )
}
