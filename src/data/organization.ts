import { nbspDeep } from '../utils/nbsp'

const rawOrganization = {
  shortName: 'ИП Демченко Лилия Юрьевна',
  fullName: 'Индивидуальный предприниматель Демченко Лилия Юрьевна',
  founder: 'Демченко Лилия Юрьевна',
  createdDate: '13 июня 2024 года',
  inn: '222209476756',
  ogrnip: '317774600540042',
  address: '121096 г. Москва, 2-я Филевская, 10',
  map: {
    lon: 37.492635,
    lat: 55.737715,
    zoom: 17,
  },
  phone: '8 (800) 775-60-47',
  phoneHref: 'tel:88007756047',
  schedule: {
    mode: 'Организация функционирует в режиме 5-дневной рабочей недели, понедельник — пятница. Выходные дни: суббота, воскресенье и праздничные дни, установленные законодательством РФ.',
    days: 'Понедельник — пятница',
    time: 'с 9:00 до 18:00',
    hours: 'Понедельник — пятница: с 9:00 до 18:00',
  },
}

export const organization = nbspDeep(rawOrganization)

export const basicInfoItems = nbspDeep([
  {
    title: 'Адрес места осуществления образовательной деятельности',
    value: organization.address,
    icon: 'map' as const,
    color: 'teal' as const,
  },
  {
    title: 'Место нахождения образовательной организации',
    value: organization.address,
    icon: 'building' as const,
    color: 'lavender' as const,
  },
  {
    title: 'Контактные телефоны',
    value: organization.phone,
    href: organization.phoneHref,
    icon: 'phone' as const,
    color: 'orange' as const,
  },
  {
    title: 'Режим работы',
    value: organization.schedule.mode,
    icon: 'clock' as const,
    color: 'green' as const,
  },
  {
    title: 'График работы',
    value: organization.schedule.hours,
    icon: 'calendar' as const,
    color: 'teal' as const,
  },
  {
    title: 'Учредитель',
    value: organization.founder,
    icon: 'user' as const,
    color: 'lavender' as const,
  },
  {
    title: 'Дата создания',
    value: organization.createdDate,
    icon: 'calendar' as const,
    color: 'orange' as const,
  },
  {
    title: 'ИНН',
    value: organization.inn,
    icon: 'file' as const,
    color: 'green' as const,
  },
  {
    title: 'ОГРНИП',
    value: organization.ogrnip,
    icon: 'file' as const,
    color: 'teal' as const,
  },
  {
    title: 'Сокращённое наименование',
    value: organization.shortName,
    icon: 'building' as const,
    color: 'lavender' as const,
  },
  {
    title: 'Полное наименование',
    value: organization.fullName,
    icon: 'building' as const,
    color: 'orange' as const,
  },
])
