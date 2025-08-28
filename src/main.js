import './style.css'
import { setupMockData } from './webgl/utils/mappings.js'

// Setup mock data
setupMockData()

// Import your minified code here and clean it up
// You can now use ES6 imports and have proper file organization

// Example of how to structure the main canvas class:
import { Canvas } from './core/webgl/Canvas.js'

class App {
  constructor() {
    this.canvas = new Canvas({ template: 'home' })
    this.addEventListeners()
    this.onResize()
    this.update()
  }

  onResize() {
    this.canvas?.onResize()
  }

  update() {
    this.canvas?.update()
    requestAnimationFrame(this.update.bind(this))
  }

  addEventListeners() {
    window.addEventListener('resize', this.onResize.bind(this))
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.remove('preload')
  window.APP = new App()
})