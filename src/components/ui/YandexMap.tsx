'use client'

import { organization } from '@/data/organization'

function buildYandexMapSrc() {
  const { lon, lat, zoom } = organization.map
  const ll = `${lon},${lat}`
  const params = new URLSearchParams({
    ll,
    z: String(zoom),
    pt: `${ll},pm2rdm`,
    l: 'map',
  })

  return `https://yandex.ru/map-widget/v1/?${params.toString()}`
}

export function YandexMap({ className = '' }: { className?: string }) {
  return (
    <iframe
      title="Карта Sun School"
      src={buildYandexMapSrc()}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}
