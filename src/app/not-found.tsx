import type { Metadata } from 'next'
import { NotFoundPage } from '@/views/NotFoundPage'

export const metadata: Metadata = {
  title: 'Страница не найдена',
  description:
    'Такой страницы нет. Вернитесь на главную Sun School или откройте программы, педагогов и контакты.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return <NotFoundPage />
}
