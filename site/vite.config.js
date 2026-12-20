import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { readFileSync } from 'node:fs'

const notices = ['vue', '@fontsource-variable/inter-tight', '@fontsource-variable/newsreader']
  .map(name => readFileSync(new URL('./node_modules/' + name + '/LICENSE', import.meta.url), 'utf8'))
  .join('\n')

export default defineConfig({
  plugins: [vue(), viteSingleFile(), {
    name: 'bundled-notices',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace('</body>', () => '<!--\n' + notices.replaceAll('--','- -') + '\n-->\n</body>')
    }
  }],
  base: './',
  build: { target: 'es2022' }
})
