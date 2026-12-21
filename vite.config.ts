import process from 'node:process'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/

export default defineConfig(({ mode }) => {
  return {
    // relativo: sirve igual en /landing-web/ (GitHub Pages) que en un dominio propio
    base: './',
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      port: Number.parseInt(
        loadEnv(mode, process.cwd(), '').PORT || '8089',
        10,
      ),
    },
  }
})
