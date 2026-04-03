#!/usr/bin/env node
// scripts/postinstall.js
// Copies *.example files to their real counterparts if the target does not exist yet.
// Runs automatically after `pnpm install` via the "postinstall" script in package.json.

import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname

const copies = [
  { from: '.env.example', to: '.env' },
  { from: '.vscode/settings.json.example', to: '.vscode/settings.json' },
  { from: '.zed/settings.json.example', to: '.zed/settings.json' },
]

let created = 0

for (const { from, to } of copies) {
  const src = join(ROOT, from)
  const dest = join(ROOT, to)

  if (!existsSync(src)) {
    console.log(`  skip   ${to}  (no ${from} found)`)
    continue
  }

  if (existsSync(dest)) {
    console.log(`  exists ${to}`)
    continue
  }

  copyFileSync(src, dest)
  console.log(`  created ${to}`)
  created++
}

if (created > 0) {
  console.log(`\npostinstall: ${created} file(s) created from .example templates.`)
}
