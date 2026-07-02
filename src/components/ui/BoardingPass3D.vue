<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

// ─── Mockup data (front of the pass) ─────────────────────────────────────────
interface Pass {
  passenger: string
  from: string
  to: string
  flight: string
  date: string
  time: string
  seat: string
  gate: string
  sec: string
}

const PASS: Pass = {
  passenger: 'JOHN SMITH', from: 'NYC', to: 'LA', flight: 'BH01122',
  date: '25MAY', time: '20:10', seat: '16C', gate: 'B27', sec: '7',
}

// random booking id shown on the back
const randId = () => {
  const s = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'
  let out = ''
  for (let i = 0; i < 6; i++) out += s[Math.floor(Math.random() * s.length)]
  return out
}

const hostRef = ref<HTMLDivElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let card: THREE.Group | null = null
let frameId = 0
let ro: ResizeObserver | null = null
const disposables: { dispose: () => void }[] = []

// drag-to-rotate interaction state
const rot = { x: 0, y: 0 }
const vel = { x: 0, y: 0 }
let dragging = false
let lastX = 0
let lastY = 0
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

// Boarding-pass proportions (~ the reference image)
const TEX_W = 1300
const TEX_H = 600
const CARD_W = 5.2
const CARD_H = (TEX_H / TEX_W) * CARD_W
const CARD_D = 0.12
const RAD = 70                 // friendly rounded corners
const BASE_Y = -0.55           // sit a bit lower in the frame
const AUTO_SPIN = 0.5          // idle spin speed (rad/s)
const BLUE = '#3b8fd4'         // softer, friendlier blue
const BLUE_DK = '#2c79bd'
const AMBER = '#ffb454'        // warm accent
const INK = '#27384a'          // soft navy instead of harsh black

// ─── Canvas → CanvasTexture ──────────────────────────────────────────────────
function makeTexture(draw: (ctx: CanvasRenderingContext2D) => void, mirror = false) {
  const c = document.createElement('canvas')
  c.width = TEX_W
  c.height = TEX_H
  const ctx = c.getContext('2d')!
  if (mirror) {
    // back face is seen mirrored after a 180° Y-flip — pre-mirror so text reads
    ctx.translate(TEX_W, 0)
    ctx.scale(-1, 1)
  }
  draw(ctx)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  disposables.push(tex)
  return tex
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// ─── Texture helpers ─────────────────────────────────────────────────────────
function paperGrain(ctx: CanvasRenderingContext2D) {
  for (let i = 0; i < 5200; i++) {
    const x = Math.random() * TEX_W
    const y = Math.random() * TEX_H
    const a = Math.random() * 0.05
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a * 1.6})`
    ctx.fillRect(x, y, 1.6, 1.6)
  }
}

function guilloche(ctx: CanvasRenderingContext2D, color: string) {
  ctx.strokeStyle = color
  ctx.lineWidth = 1
  for (let k = 90; k < TEX_H - 70; k += 11) {
    ctx.beginPath()
    for (let x = 220; x <= TEX_W - 20; x += 8) {
      const y = k + Math.sin(x / 55 + k / 38) * 6
      x === 220 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
}

function chip(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, bg: string, fg: string, font: string, padX = 22, h = 50) {
  ctx.font = font
  const w = ctx.measureText(text).width + padX * 2
  roundRect(ctx, x, y, w, h, h / 2)
  ctx.fillStyle = bg
  ctx.fill()
  ctx.fillStyle = fg
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x + padX, y + h / 2 + 1)
  ctx.textBaseline = 'alphabetic'
  return w
}

function drawBarcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = INK
  let cx = x
  while (cx < x + w) {
    const bw = 2 + Math.random() * 7
    if (Math.random() > 0.4) ctx.fillRect(cx, y, bw, h)
    cx += bw + 1 + Math.random() * 3
  }
}

const LABEL = '600 18px "Trebuchet MS", "Segoe UI", sans-serif'
const VALUE = 'bold 30px "Trebuchet MS", "Segoe UI", sans-serif'

function row(ctx: CanvasRenderingContext2D, label: string, value: string, x: number, y: number, valueX: number) {
  ctx.fillStyle = '#8aa0b4'
  ctx.font = LABEL
  ctx.fillText(label, x, y)
  ctx.fillStyle = INK
  ctx.font = VALUE
  ctx.fillText(value, valueX, y - 6)
}

function stack(ctx: CanvasRenderingContext2D, label: string, value: string, x: number, y: number, vFont = '600 26px "Trebuchet MS", "Segoe UI", sans-serif') {
  ctx.fillStyle = '#8aa0b4'
  ctx.font = LABEL
  ctx.fillText(label, x, y)
  ctx.fillStyle = INK
  ctx.font = vFont
  ctx.fillText(value, x, y + 26)
}

// Shared card body + background texture
function drawBody(ctx: CanvasRenderingContext2D, m: number) {
  roundRect(ctx, m, m, TEX_W - 2 * m, TEX_H - 2 * m, RAD)
  // warm off-white paper gradient
  const g = ctx.createLinearGradient(0, 0, 0, TEX_H)
  g.addColorStop(0, '#ffffff')
  g.addColorStop(1, '#f4f7fb')
  ctx.fillStyle = g
  ctx.fill()
}

// ─── Front: the boarding pass ────────────────────────────────────────────────
function frontTexture(d: Pass) {
  return makeTexture(ctx => {
    const m = 8
    const W = TEX_W
    const H = TEX_H
    const divider = Math.round(W * 0.70)

    drawBody(ctx, m)

    ctx.save()
    roundRect(ctx, m, m, W - 2 * m, H - 2 * m, RAD)
    ctx.clip()

    // textures: guilloché security lines + faint world-map dots + paper grain
    guilloche(ctx, 'rgba(59,143,212,0.06)')
    ctx.fillStyle = 'rgba(120,140,165,0.10)'
    for (let yy = 120; yy < H - 90; yy += 14) {
      for (let xx = 230; xx < W - 30; xx += 14) {
        if (Math.random() > 0.6) ctx.fillRect(xx, yy, 3, 3)
      }
    }
    paperGrain(ctx)

    // top & bottom blue bands (gradient)
    const bg = ctx.createLinearGradient(0, 0, 0, 74)
    bg.addColorStop(0, BLUE)
    bg.addColorStop(1, BLUE_DK)
    ctx.fillStyle = bg
    ctx.fillRect(m, m, W - 2 * m, 74)
    ctx.fillStyle = BLUE
    ctx.fillRect(m, H - m - 50, W - 2 * m, 50)

    // titles (friendly rounded font + plane icon)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 34px "Arial Rounded MT Bold", "Trebuchet MS", sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText('✈  BOARDING PASS', m + 34, m + 38)
    ctx.font = 'bold 28px "Arial Rounded MT Bold", "Trebuchet MS", sans-serif'
    ctx.fillText('BOARDING PASS', divider + 26, m + 38)

    // friendly footer line in bottom band
    ctx.font = 'bold 22px "Trebuchet MS", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('✈  Have a pleasant flight!', (m + divider) / 2 + 60, H - m - 25)
    ctx.textAlign = 'start'
    ctx.textBaseline = 'alphabetic'

    // perforation: column of holes on the divider
    ctx.fillStyle = '#dde7f0'
    for (let yy = m + 95; yy < H - m - 70; yy += 34) {
      ctx.beginPath()
      ctx.arc(divider, yy, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#ffffff'
    ;[m + 37, H - m - 25].forEach(yy => {
      ctx.beginPath()
      ctx.arc(divider, yy, 11, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.restore()

    // ── MAIN section ──
    drawBarcode(ctx, m + 34, 120, 110, H - 250)

    const xL = 240
    const vL = 420
    row(ctx, 'PASSENGER', d.passenger, xL, 150, vL)
    row(ctx, 'FLYING FROM', d.from, xL, 206, vL)
    row(ctx, 'TO', d.to, xL, 262, vL)
    row(ctx, 'FLIGHT', d.flight, xL, 318, vL)
    row(ctx, 'DEPARTURE DATE', d.date, xL, 374, vL)
    row(ctx, 'DEPARTURE TIME', d.time, xL, 430, vL)

    const xC = 680
    const vC = 770
    row(ctx, 'SEC', d.sec, xC, 150, vC)
    // friendly amber chips for the important bits
    ctx.font = LABEL
    ctx.fillStyle = '#8aa0b4'
    ctx.fillText('SEAT', xC, 206)
    chip(ctx, d.seat, vC, 184, AMBER, INK, 'bold 26px "Trebuchet MS", sans-serif')
    ctx.fillStyle = '#8aa0b4'
    ctx.fillText('GATE', xC, 262)
    chip(ctx, d.gate, vC, 240, '#e9f1f9', BLUE_DK, 'bold 26px "Trebuchet MS", sans-serif')

    // little flight-path doodle FROM ✈ TO
    ctx.strokeStyle = 'rgba(59,143,212,0.5)'
    ctx.setLineDash([6, 6])
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(680, 360)
    ctx.lineTo(860, 360)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = BLUE
    ctx.font = '26px "Trebuchet MS", sans-serif'
    ctx.fillText('✈', 866, 369)
    ctx.fillStyle = INK
    ctx.font = 'bold 22px "Trebuchet MS", sans-serif'
    ctx.fillText(d.from, 680, 345)
    ctx.fillText(d.to, 840, 345)

    // ── STUB section ──
    const xs = divider + 28
    stack(ctx, 'PASSENGER', d.passenger, xs, 116)
    stack(ctx, 'FROM', d.from, xs, 188)
    stack(ctx, 'TO', d.to, xs + 175, 188)
    stack(ctx, 'FLIGHT NUMBER', d.flight, xs, 256)
    stack(ctx, 'GATE', d.gate, xs, 322)
    stack(ctx, 'DATE', d.date, xs, 388)
    ctx.fillStyle = '#8aa0b4'
    ctx.font = LABEL
    ctx.fillText('SEAT', xs, 470)
    chip(ctx, d.seat, xs, 488, AMBER, INK, 'bold 40px "Arial Rounded MT Bold", sans-serif', 26, 64)
  })
}

// ─── Back: just a random id ──────────────────────────────────────────────────
function backTexture(id: string) {
  return makeTexture(ctx => {
    const m = 8
    const W = TEX_W
    const H = TEX_H

    drawBody(ctx, m)

    ctx.save()
    roundRect(ctx, m, m, W - 2 * m, H - 2 * m, RAD)
    ctx.clip()
    guilloche(ctx, 'rgba(59,143,212,0.07)')
    paperGrain(ctx)
    const bg = ctx.createLinearGradient(0, 0, 0, 74)
    bg.addColorStop(0, BLUE)
    bg.addColorStop(1, BLUE_DK)
    ctx.fillStyle = bg
    ctx.fillRect(m, m, W - 2 * m, 74)
    ctx.restore()

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 34px "Arial Rounded MT Bold", "Trebuchet MS", sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText('✈  BOARDING PASS', m + 34, m + 38)
    ctx.textBaseline = 'alphabetic'

    ctx.textAlign = 'center'
    ctx.fillStyle = '#8aa0b4'
    ctx.font = '600 26px "Trebuchet MS", sans-serif'
    ctx.fillText('BOOKING REFERENCE', W / 2, H / 2 - 72)

    // friendly rounded chip around the random id
    ctx.font = 'bold 92px "Arial Rounded MT Bold", monospace'
    const tw = ctx.measureText(id).width
    roundRect(ctx, W / 2 - tw / 2 - 46, H / 2 - 58, tw + 92, 120, 60)
    ctx.fillStyle = '#eef4fb'
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = BLUE
    ctx.stroke()
    ctx.fillStyle = INK
    ctx.textBaseline = 'middle'
    ctx.fillText(id, W / 2, H / 2 + 4)
    ctx.textBaseline = 'alphabetic'

    ctx.fillStyle = '#8aa0b4'
    ctx.font = '600 22px "Trebuchet MS", sans-serif'
    ctx.fillText('✈  Thanks for flying with us!', W / 2, H / 2 + 130)
    ctx.textAlign = 'start'
  })
}

// rounded-rectangle outline, centered on the origin
function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

// remap a ShapeGeometry's UVs to 0..1 across the card so the texture maps cleanly
function normalizeUV(geo: THREE.BufferGeometry, w: number, h: number) {
  const pos = geo.attributes.position!
  const uv = geo.attributes.uv!
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h)
  }
  uv.needsUpdate = true
}

function buildCard(d: Pass) {
  // world-space corner radius matched to the texture's RAD
  const r = (RAD / TEX_W) * CARD_W
  const shape = roundedShape(CARD_W, CARD_H, r)
  const group = new THREE.Group()

  const front = new THREE.MeshStandardMaterial({ map: frontTexture(d), roughness: 0.65 })
  const back = new THREE.MeshStandardMaterial({ map: backTexture(randId()), roughness: 0.65 })
  const edge = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 0.85 })
  const hiddenCap = new THREE.MeshBasicMaterial({ visible: false })
  disposables.push(front, back, edge, hiddenCap)

  // front cap
  const frontGeo = new THREE.ShapeGeometry(shape, 16)
  normalizeUV(frontGeo, CARD_W, CARD_H)
  const frontMesh = new THREE.Mesh(frontGeo, front)
  frontMesh.position.z = CARD_D / 2
  frontMesh.castShadow = true

  // back cap (flipped so its text reads from behind)
  const backGeo = new THREE.ShapeGeometry(shape, 16)
  normalizeUV(backGeo, CARD_W, CARD_H)
  const backMesh = new THREE.Mesh(backGeo, back)
  backMesh.rotation.y = Math.PI
  backMesh.position.z = -CARD_D / 2
  backMesh.castShadow = true

  // rounded side wall gives the thickness (no square corners)
  const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: CARD_D, bevelEnabled: false, curveSegments: 16 })
  sideGeo.translate(0, 0, -CARD_D / 2)
  const sideMesh = new THREE.Mesh(sideGeo, [hiddenCap, edge])
  sideMesh.castShadow = true

  disposables.push(frontGeo, backGeo, sideGeo)
  group.add(frontMesh, backMesh, sideMesh)
  return group
}

function init() {
  const host = hostRef.value!
  const w = host.clientWidth
  const h = host.clientHeight

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100)
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(w, h)
  host.appendChild(renderer.domElement)

  scene.add(new THREE.AmbientLight(0xffffff, 1.05))
  const key = new THREE.DirectionalLight(0xffffff, 1.0)
  key.position.set(2.5, 3.5, 6)
  scene.add(key)

  card = buildCard(PASS)
  scene.add(card)

  fitCamera()
  ro = new ResizeObserver(onResize)
  ro.observe(host)

  // pointer drag to spin
  const el = renderer.domElement
  el.style.cursor = 'grab'
  el.addEventListener('pointerdown', onPointerDown)
  el.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)

  const clock = new THREE.Clock()
  let bobT = 0
  const tick = () => {
    const dt = Math.min(clock.getDelta(), 0.05)
    bobT += dt
    if (card) {
      if (!dragging) {
        rot.y += AUTO_SPIN * dt + vel.y   // idle spin + leftover drag inertia
        rot.x += vel.x
        vel.y *= 0.92
        vel.x *= 0.92
        rot.x += (0 - rot.x) * 0.03       // ease tilt back to level
      }
      rot.x = clamp(rot.x, -0.7, 0.7)
      card.rotation.y = rot.y
      card.rotation.x = rot.x + Math.sin(bobT * 0.6) * 0.03
      card.position.y = BASE_Y + Math.sin(bobT * 0.8) * 0.06
    }
    renderer!.render(scene!, camera!)
    frameId = requestAnimationFrame(tick)
  }
  tick()
}

function onPointerDown(e: PointerEvent) {
  dragging = true
  lastX = e.clientX
  lastY = e.clientY
  vel.x = 0
  vel.y = 0
  if (renderer) renderer.domElement.style.cursor = 'grabbing'
  ;(e.target as Element).setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!dragging) return
  const dx = e.clientX - lastX
  const dy = e.clientY - lastY
  lastX = e.clientX
  lastY = e.clientY
  rot.y += dx * 0.01
  rot.x = clamp(rot.x + dy * 0.01, -0.7, 0.7)
  vel.y = dx * 0.01
  vel.x = dy * 0.01
}

function onPointerUp() {
  if (!dragging) return
  dragging = false
  if (renderer) renderer.domElement.style.cursor = 'grab'
}

function fitCamera() {
  if (!camera || !hostRef.value) return
  const aspect = hostRef.value.clientWidth / hostRef.value.clientHeight
  const fov = (camera.fov * Math.PI) / 180
  const distH = CARD_H / 2 / Math.tan(fov / 2)
  const distW = CARD_W / 2 / Math.tan(fov / 2) / aspect
  camera.position.set(0, 0, Math.max(distH, distW) * 1.35)
  camera.updateProjectionMatrix()
}

function onResize() {
  if (!renderer || !camera || !hostRef.value) return
  const w = hostRef.value.clientWidth
  const h = hostRef.value.clientHeight
  renderer.setSize(w, h)
  camera.aspect = w / h
  fitCamera()
}

onMounted(init)

onUnmounted(() => {
  cancelAnimationFrame(frameId)
  ro?.disconnect()
  window.removeEventListener('pointerup', onPointerUp)
  if (renderer) {
    renderer.domElement.removeEventListener('pointerdown', onPointerDown)
    renderer.domElement.removeEventListener('pointermove', onPointerMove)
  }
  disposables.forEach(d => d.dispose())
  renderer?.dispose()
  if (renderer?.domElement && hostRef.value?.contains(renderer.domElement)) {
    hostRef.value.removeChild(renderer.domElement)
  }
  renderer = null
  scene = null
  camera = null
  card = null
})
</script>

<template>
  <div ref="hostRef" class="boarding-pass-3d" />
</template>

<style scoped>
.boarding-pass-3d {
  width: 100%;
  height: 100%;
  min-height: 420px;
}
</style>
