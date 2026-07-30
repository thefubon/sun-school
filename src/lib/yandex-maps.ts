import { organization } from '@/data/organization'

export function getYandexMapPoint() {
  const { lon, lat, zoom } = organization.map
  return { lon, lat, zoom }
}

function getEncodedAddress() {
  return encodeURIComponent(organization.address)
}

export function getYandexMapWidgetUrl() {
  const { lon, lat, zoom } = getYandexMapPoint()

  return `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=${zoom}&pt=${lon}%2C${lat}%2Cpm2rdm`
}

export function getYandexMapAppUrl() {
  const { lon, lat, zoom } = getYandexMapPoint()

  return `https://yandex.ru/maps/?rtext=~${lat},${lon}&rtt=auto&text=${getEncodedAddress()}&z=${zoom}`
}

export function getYandexMapViewUrl() {
  const { lon, lat, zoom } = getYandexMapPoint()

  return `https://yandex.ru/maps/?text=${getEncodedAddress()}&pt=${lon},${lat}&z=${zoom}&l=map`
}

export function getYandexStaticMapUrl(width = 650, height = 400) {
  const { lon, lat, zoom } = getYandexMapPoint()

  return `https://static-maps.yandex.ru/1.x/?lang=ru_RU&ll=${lon},${lat}&size=${width},${height}&z=${zoom}&l=map&pt=${lon},${lat},pm2rdm`
}
