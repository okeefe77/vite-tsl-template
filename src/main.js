import * as THREE from 'three/webgpu'
import { vec3, uv } from 'three/tsl'

const canvas = document.querySelector('#ThreeCanvas')
const sizes = {
  w: 400,
  h: 400
}

const scene = new THREE.Scene()

const geometry = new THREE.PlaneGeometry(2, 2)
const material = new THREE.MeshBasicNodeMaterial()
material.colorNode = vec3(uv(), 0)

const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// const camera = new THREE.PerspectiveCamera(75, sizes.w / sizes.h)
const camera = new THREE.OrthographicCamera()
camera.position.z = 2
scene.add(camera)

const renderer = new THREE.WebGPURenderer({
  canvas: canvas,
  antialias: true
})
await renderer.init()

renderer.setSize(sizes.w, sizes.h)

renderer.render(scene, camera)