'use client'

import { useState } from 'react'
import { MapPin, Navigation } from '@/components/ui/icons'
import { organization } from '@/data/organization'
import {
  getYandexMapAppUrl,
  getYandexMapWidgetUrl,
  getYandexStaticMapUrl,
} from '@/lib/yandex-maps'

const mapHeightClass = 'h-[320px] sm:h-[400px] lg:h-[480px]'

export function YandexMap({ className = '' }: { className?: string }) {
  const [staticMapFailed, setStaticMapFailed] = useState(false)
  const mapAppUrl = getYandexMapAppUrl()
  const staticMapUrl = getYandexStaticMapUrl(650, 400)

  return (
    <>
      <a
        href={mapAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block overflow-hidden rounded-3xl md:hidden ${mapHeightClass} ${className}`}
        aria-label="Открыть адрес Sun School в Яндекс.Картах"
      >
        {!staticMapFailed ? (
          <img
            src={staticMapUrl}
            alt={`Карта: ${organization.address}`}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setStaticMapFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sun-teal-light to-sun-teal/20 px-6 text-center">
            <MapPin className="mb-3 h-10 w-10 text-sun-teal-dark" />
            <p className="text-body font-semibold text-sun-dark">{organization.address}</p>
          </div>
        )}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/45 via-transparent to-transparent p-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-sun-teal-dark shadow-lg">
            <Navigation className="h-4 w-4" />
            Открыть в Яндекс.Картах
          </span>
        </div>
      </a>

      <iframe
        title="Карта Sun School"
        src={getYandexMapWidgetUrl()}
        className={`hidden w-full border-0 md:block ${mapHeightClass} ${className}`}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </>
  )
}
