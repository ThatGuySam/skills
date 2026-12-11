// Agents Assemble 3D reveal. Extrudes the logo's own SVG paths with three.js,
// renders carved-stone letters with a moving key light, and hands the final frame
// to PageTitle.astro, which flies it onto the still logo. Loaded only when the
// reveal plays; PageTitle falls back to the 2D reveal if this fails or is slow.
import {
  ACESFilmicToneMapping,
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  RepeatWrapping,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three"
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js"
import geometrySvg from "./logo-reveal-3d-geometry.svg?raw"

const T = 9.8 // seconds; the same beats as the 2D reveal
const ease = {
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  out: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
}
const clamp01 = (t) => Math.min(1, Math.max(0, t))
const span = (t, a, b) => clamp01((t - a) / (b - a))
const lerp = (a, b, t) => a + (b - a) * t
const lerpV = (a, b, t) =>
  new Vector3(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t))

// Depth, forward offset and material per logo part (SVG units; the logo is 1070 x 300).
const PARTS = {
  ring: { depth: 28, z: 0, mat: "stone" },
  heroA: { depth: 34, z: 4, mat: "stone" },
  check: { depth: 26, z: 26, mat: "green" },
  gents: { depth: 30, z: 0, mat: "stone" },
  bars: { depth: 12, z: 0, mat: "stone" },
  assemble: { depth: 14, z: 4, mat: "green" },
}

// Close-ups: camera position and look-at, start and end, in centred logo units (y up).
const SHOTS = [
  {
    from: 0.3,
    to: 2.3,
    cam: [
      [-300, -40, 250],
      [-330, -25, 190],
    ],
    look: [
      [-370, 0, 0],
      [-372, 6, 0],
    ],
  },
  {
    from: 2.3,
    to: 3.9,
    cam: [
      [540, -70, 170],
      [470, -45, 150],
    ],
    look: [
      [360, 25, -10],
      [330, 28, 0],
    ],
  },
  {
    from: 3.9,
    to: 5.7,
    cam: [
      [-160, -190, 150],
      [330, -185, 145],
    ],
    look: [
      [-70, -96, 0],
      [300, -96, 0],
    ],
  },
]

// Small seeded PRNG (mulberry32) so the stone looks the same on every play.
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function stoneTextures() {
  const random = seeded(20261211)
  const size = 512
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const ctx = canvas.getContext("2d")
  ctx.fillStyle = "#808080"
  ctx.fillRect(0, 0, size, size)
  // Fractal value noise: random small canvases scaled up with smoothing.
  for (const [cells, alpha] of [
    [6, 0.5],
    [16, 0.35],
    [48, 0.3],
    [128, 0.25],
    [256, 0.2],
  ]) {
    const small = document.createElement("canvas")
    small.width = small.height = cells
    const sctx = small.getContext("2d")
    const data = sctx.createImageData(cells, cells)
    for (let i = 0; i < data.data.length; i += 4) {
      const v = random() * 255
      data.data[i] = data.data[i + 1] = data.data[i + 2] = v
      data.data[i + 3] = 255
    }
    sctx.putImageData(data, 0, 0)
    ctx.globalAlpha = alpha
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(small, 0, 0, size, size)
  }
  // Pits and chips.
  ctx.globalAlpha = 1
  for (let i = 0; i < 900; i++) {
    const r = random() ** 3 * 4 + 0.6
    ctx.fillStyle = `rgba(20,20,20,${0.4 + random() * 0.5})`
    ctx.beginPath()
    ctx.arc(random() * size, random() * size, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const make = () => {
    const tex = new CanvasTexture(canvas)
    tex.wrapS = tex.wrapT = RepeatWrapping
    tex.repeat.set(1 / 180, 1 / 180)
    return tex
  }
  const color = make()
  color.colorSpace = SRGBColorSpace
  return { color, bump: make() }
}

function materials() {
  const { color, bump } = stoneTextures()
  const stone = (hex, bumpScale) =>
    new MeshStandardMaterial({
      color: new Color(hex),
      map: color,
      bumpMap: bump,
      bumpScale,
      roughness: 0.93,
      metalness: 0,
    })
  const green = (hex, emissive) =>
    new MeshStandardMaterial({
      color: new Color(hex),
      emissive: new Color(emissive),
      emissiveIntensity: 0.55,
      roughness: 0.38,
      metalness: 0.1,
    })
  return {
    stone: [stone("#e6e4de", 3), stone("#86837c", 2.2)], // front caps, side walls
    green: [green("#4ade80", "#0f6b32"), green("#1b6b3d", "#052c15")],
  }
}

function buildLogo() {
  const { paths } = new SVGLoader().parse(geometrySvg)
  const mats = materials()
  const logo = new Group()
  for (const path of paths) {
    const part = path.userData.node.closest("[data-part]")?.dataset.part
    const spec = PARTS[part]
    if (!spec) continue
    for (const shape of path.toShapes()) {
      const geometry = new ExtrudeGeometry(shape, {
        depth: spec.depth,
        bevelEnabled: true,
        bevelThickness: 4,
        bevelSize: 2.2,
        bevelSegments: 3,
        curveSegments: 8,
      })
      const mesh = new Mesh(geometry, mats[spec.mat])
      mesh.position.z = -spec.z // the turn-over below maps local -z to world +z
      mesh.castShadow = mesh.receiveShadow = true
      logo.add(mesh)
    }
  }
  // SVG y points down: turn the logo over about x (a rotation, so faces keep their winding),
  // which also sends the extrusion away from the camera. Then centre it.
  const pivot = new Group()
  logo.rotation.x = Math.PI
  logo.position.set(-535, 150, 0)
  pivot.add(logo)
  return pivot
}

// Frees GPU memory and the WebGL context, so replays never pile up contexts.
function teardown(renderer, scene) {
  scene?.traverse((o) => {
    o.geometry?.dispose()
    for (const material of [o.material].flat()) {
      material?.map?.dispose()
      material?.bumpMap?.dispose()
      material?.dispose()
    }
  })
  renderer.dispose()
  if (!renderer.getContext().isContextLost()) renderer.forceContextLoss()
}

export function createReveal({ canvas }) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  })
  // A shader that fails to compile throws, so PageTitle falls back to the 2D reveal.
  renderer.debug.checkShaderErrors = true
  renderer.debug.onShaderError = () => {
    throw new Error("3D reveal shader failed to compile")
  }
  let scene
  try {
    scene = new Scene()
    return setup(renderer, scene)
  } catch (error) {
    teardown(renderer, scene)
    throw error
  }
}

function setup(renderer, scene) {
  const coarse = matchMedia("(pointer: coarse)").matches
  renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap

  const camera = new PerspectiveCamera(35, 1, 10, 6000)
  const logo = buildLogo()
  scene.add(logo)

  // Back plane that only shows shadows, so letters cast onto "the wall" behind them.
  const wall = new Mesh(
    new PlaneGeometry(4000, 2000),
    new ShadowMaterial({ opacity: 0.6, transparent: true }),
  )
  wall.position.z = -48
  wall.receiveShadow = true
  scene.add(wall)

  scene.add(new AmbientLight(0x9aa59c, 0.25))
  scene.add(new HemisphereLight(0xe6ece6, 0x0b1a10, 0.55))
  const key = new DirectionalLight(0xf6f4ee, 3.2)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, {
    left: -700,
    right: 700,
    top: 400,
    bottom: -400,
    near: 10,
    far: 3000,
  })
  key.shadow.bias = -0.0004
  scene.add(key, key.target)
  // Soft fill from the camera side so front faces and bevels read during the hold.
  const fill = new DirectionalLight(0xdfe8ff, 0)
  fill.position.set(0, -200, 1500)
  scene.add(fill)
  const rim = new PointLight(0x4ade80, 0, 0, 0) // no falloff, so intensity is a plain multiplier
  rim.position.set(-370, 40, -140)
  scene.add(rim)

  const size = { w: 1, h: 1 }
  function resize() {
    size.w = innerWidth
    size.h = innerHeight
    renderer.setSize(size.w, size.h, false)
    camera.aspect = size.w / size.h
    camera.updateProjectionMatrix()
  }
  resize()

  // Distance at which the logo's front face spans 86% of the viewport width (or 60% of its height).
  function heroDistance() {
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    const byWidth = 1070 / 0.86 / (2 * tan * camera.aspect)
    const byHeight = 300 / 0.6 / (2 * tan)
    return Math.max(byWidth, byHeight)
  }

  // Poses the scene for time t (seconds). Returns nothing; the caller renders.
  function pose(t) {
    logo.visible = t >= 0.3 && !(t >= 5.7 && t < 6.2)
    const shot = SHOTS.find((s) => t >= s.from && t < s.to)
    const d = heroDistance()
    if (shot) {
      const k = ease.inOut(span(t, shot.from, shot.to))
      camera.position.copy(lerpV(shot.cam[0], shot.cam[1], k))
      camera.lookAt(lerpV(shot.look[0], shot.look[1], k))
      logo.position.z = 0
      // A low key light rakes across the texture during each shot.
      key.position.set(lerp(-900, 900, k), 220, 260)
      key.intensity = 3.2
      rim.intensity = 0
      fill.intensity = 0.25
    } else {
      // Full logo: slam in, hold while the key light sweeps, settle frontal for the hand-off.
      const slam = span(t, 6.2, 6.55)
      logo.position.z = lerp(d * 0.82, 0, ease.in(slam))
      const orbit = 1 - ease.inOut(span(t, 6.6, 8.2))
      camera.position.set(-140 * orbit, -30 * orbit, d)
      camera.lookAt(0, 0, 0)
      if (t > 6.55 && t < 6.95) {
        const amp = 7 * (1 - span(t, 6.55, 6.95))
        camera.position.x += (Math.random() - 0.5) * amp * 2
        camera.position.y += (Math.random() - 0.5) * amp * 2
      }
      const sweep = ease.inOut(span(t, 6.9, 8.0))
      key.position.set(lerp(-1100, 700, sweep), 300, 700)
      key.intensity = t < 6.2 ? 0 : 3.4
      fill.intensity = t < 6.2 ? 0 : 0.9
      rim.intensity = t < 6.2 ? 0 : 2.5 * (1 - span(t, 8.2, 9.2))
    }
    wall.material.opacity = 0.6 * (1 - span(t, 8.0, 8.8))
  }

  function render(t) {
    pose(t)
    renderer.render(scene, camera)
  }

  return {
    render,
    resize,
    // Where the logo's front face sits on screen at the end (frontal camera): 86% of the width, centred.
    heroBox() {
      const tan = Math.tan((camera.fov * Math.PI) / 360)
      const visibleW = 2 * heroDistance() * tan * camera.aspect
      const width = (1070 / visibleW) * size.w
      return { width, left: (size.w - width) / 2, top: (size.h - (width * 300) / 1070) / 2 }
    },
    dispose() {
      teardown(renderer, scene)
    },
  }
}
