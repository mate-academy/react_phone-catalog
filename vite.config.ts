import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

let outputDirectory = ''

const githubPagesFallback: Plugin = {
  name: 'github-pages-fallback',
  apply: 'build',
  configResolved(config) {
    outputDirectory = config.build.outDir
  },
  closeBundle() {
    const indexPath = resolve(outputDirectory, 'index.html')

    copyFileSync(indexPath, resolve(outputDirectory, '404.html'))
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), githubPagesFallback],
})
