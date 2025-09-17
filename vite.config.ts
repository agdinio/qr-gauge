import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import svgr from 'vite-plugin-svgr'
// import svgLoader from 'vite-svg-loader'
// import react from '@vitejs/plugin-react-swc'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({include: '**/*.svg?react'}),
  ]
})
