import * as THREE from 'three/webgpu'
import { vec3, uv } from 'three/tsl'

const shader = new THREE.MeshBasicNodeMaterial()

shader.colorNode = vec3(uv(), 1)

export default shader