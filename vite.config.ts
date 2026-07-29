import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import { arbitrarySizing } from './vite-plugins/arbitrary-sizing'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [devtools(), arbitrarySizing(), tanstackStart(), viteReact()],
})

export default config
