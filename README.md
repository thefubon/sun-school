# Sun Lilia

Сайт детского образовательного центра на Next.js. Основной домен — sun-lilia.ru.
Продакшен-сборка статическая. На хостинге достаточно раздачи файлов по HTTPS.

## Разработка и проверка

Установите зависимости командой `npm ci`. Для разработки используйте `npm run dev`.
Команда `npm run gate` запускает линтер, TypeScript, сборку и npm audit.
После сборки `npm start` открывает локальную копию на порту 3000 через Python 3.

Оригиналы изображений находятся в `design/photography/images`. После замены оригинала
запустите `npm run images`, чтобы обновить WebP в `public/assets/images` и таблицу размеров.
PDF для каждой комбинации тем визита создаются при сборке.

## Публикация

GitHub Actions собирает и проверяет каждое обновление ветки main, затем публикует
содержимое `out/` на GitHub Pages. Домен sun-lilia.ru указывается в Settings → Pages.
Сайт собирается для корня собственного домена. Бесплатные DNS-серверы ns1.reg.ru и ns2.reg.ru обслуживают зону домена. Основная запись DNS указывает
на GitHub Pages, для www используется CNAME на thefubon.github.io.

[Настройка домена и HTTPS в GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
