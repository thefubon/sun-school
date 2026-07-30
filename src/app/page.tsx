import { HomePage } from '@/views/HomePage'
import { JsonLd } from '@/components/seo/JsonLd'
import { createMetadata } from '@/lib/metadata'
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  pagesSeo,
} from '@/data/seo'

export const metadata = createMetadata(pagesSeo.home)

export default function Page() {
  return (
    <>
      <JsonLd data={[buildWebSiteJsonLd(), buildOrganizationJsonLd()]} />
      <HomePage />
    </>
  )
}
