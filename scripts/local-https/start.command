#!/bin/zsh
set -eu
cd "${0:A:h}/../.."
exec ./node_modules/.bin/next dev -H 127.0.0.1 -p 43180 --experimental-https --experimental-https-cert tmp/local-https/sun-lilia.pem --experimental-https-key tmp/local-https/sun-lilia-key.pem
