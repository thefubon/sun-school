import { ProgramsPage } from '@/views/ProgramsPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { createMetadata } from '@/lib/metadata'
import {
  buildBreadcrumbJsonLd,
  buildCourseJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '@/data/seo'

export const metadata = createMetadata(pagesSeo.programs)

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildCourseJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Образовательные программы', path: '/programs' },
          ]),
        ]}
      />
      <ProgramsPage />
    </>
  )
}
