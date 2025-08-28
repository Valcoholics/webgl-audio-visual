import { 
    Renderer, 
    Camera, 
    Transform, 
    Mesh, 
    Program, 
    Plane 
  } from 'ogl'
  import { gsap } from 'gsap'
  import _ from 'lodash'
  import * as dat from 'dat.gui'
  import screenfull from 'screenfull'
  
  // OGL mappings for minified code
  export const Ps = Renderer
  export const Ws = Camera  
  export const Hs = Transform
  export const ur = Mesh
  export const ir = Program
  export const Js = Plane
  
  // Library mappings
  export const Dn = gsap
  export const zo = dat.GUI
  export const Lr = () => screenfull
  
  // Utility function mappings
  export const In = () => (arr, fn) => arr.forEach(fn)
  export const Vo = () => (obj) => {
    const values = Object.values(obj)
    return values[Math.floor(Math.random() * values.length)]
  }
  
  export const jn = {
    isMobile: () => /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  
  export const Xn = () => (prop) => {
    const prefixes = ['webkit', 'moz', 'ms', 'o']
    const style = document.createElement('div').style
    if (prop in style) return prop
    const capitalized = prop.charAt(0).toUpperCase() + prop.slice(1)
    for (let prefix of prefixes) {
      if (prefix + capitalized in style) return prefix + capitalized
    }
    return prop
  }
  
  export const e = () => (obj) => obj // Event emitter placeholder
  export const ts = (current, target, ease) => current + (target - current) * ease // Lerp
  
  // Mock data
  export const setupMockData = () => {
    window.MUSIC = [
      {
        text: "Sample Track 1",
        url: "/audio/track1.mp3"
      },
      {
        text: "Sample Track 2", 
        url: "/audio/track2.mp3"
      }
    ]
  }