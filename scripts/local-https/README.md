# Локальный HTTPS на macOS

Запускайте команды из корня проекта. Создайте сертификат для своего Mac с помощью установленного `mkcert`.

```sh
mkcert -install
mkdir -p -m 700 tmp/local-https
mkcert -cert-file tmp/local-https/sun-lilia.pem -key-file tmp/local-https/sun-lilia-key.pem sun-lilia.ru localhost 127.0.0.1
./scripts/local-https/start.command
```

Сервер откроется по адресу `https://127.0.0.1:43180`. Сертификат и ключ хранятся в исключённой из Git папке `tmp/`.

Для адреса `https://sun-lilia.ru:43180` запустите `node scripts/local-https/port-proxy.cjs` в другом терминале, если прокси ещё не запущен. В текущем сетевом подключении macOS укажите URL автоматической настройки прокси `http://127.0.0.1:43179/sun-lilia.pac`. Это правило направляет на локальный сервер только HTTPS и WebSocket для порта 43180 этого домена. При остановке прокси отключите его автоматическую настройку.
