import { defineConfig } from 'vite'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  plugins: [
    glsl({
      include: [
        '**/*.glsl', 
        '**/*.vert', 
        '**/*.frag', 
        '**/*.vs', 
        '**/*.fs'
      ],
      exclude: 'node_modules/**',
      compress: false
    })
  ],
  server: {
    port: 3000,
    open: true
  },
  build: {
    target: 'es2015',
    rollupOptions: {
      output: {
        manualChunks: {
          'webgl-libs': ['ogl'],
          'animation': ['gsap'],
          'audio': ['howler'],
          'ui': ['dat.gui', 'screenfull'],
          'utils': ['lodash']
        }
      }
    }
  }
})