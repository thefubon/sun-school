// macOS resolves the public hostname normally. Only the local preview uses CONNECT.
const http = require('node:http')
const net = require('node:net')

const address = '127.0.0.1'
const previewPort = 43180
const proxyPort = 43179
const target = 'sun-lilia.ru:' + previewPort
const pac = `function FindProxyForURL(url, host) {
  if (host.toLowerCase() === 'sun-lilia.ru' && /^(https|wss):\\/\\/sun-lilia\\.ru:43180(\\/|$)/i.test(url)) {
    return 'PROXY 127.0.0.1:43179';
  }
  return 'DIRECT';
}`

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' || req.url !== '/sun-lilia.pac') {
    res.writeHead(404).end()
    return
  }
  res.writeHead(200, { 'Content-Type': 'application/x-ns-proxy-autoconfig', 'Cache-Control': 'no-cache' })
  res.end(pac)
})

server.on('connect', (req, client, head) => {
  if (req.url.toLowerCase() !== target) {
    client.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n')
    return
  }
  const upstream = net.connect(previewPort, address, () => {
    client.write('HTTP/1.1 200 Connection Established\r\n\r\n')
    if (head.length) upstream.write(head)
    client.pipe(upstream).pipe(client)
  })
  client.on('error', () => upstream.destroy())
  client.on('close', () => upstream.destroy())
  upstream.on('error', () => client.destroy())
})

server.listen(proxyPort, address)
