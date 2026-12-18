import rss from './rss.mjs'
import { writeFileSync } from 'node:fs'
import config from '../next.config.js'

async function postbuild() {
  await rss()
  if (process.env.CLOUDFLARE_WORKERS) {
    const lines = config.securityHeaders.map(({ key, value }) => `  ${key}: ${value}`)
    writeFileSync('out/_headers', ['/*', ...lines, ''].join('\n'))
  }
}

postbuild()
