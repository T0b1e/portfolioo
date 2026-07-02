<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'

// ─── Types ────────────────────────────────────────────────────────────────────
type ItemKind = 'note' | 'photo'

interface BoardItem {
  id: string
  kind: ItemKind
  x: number
  y: number
  content: string     // text for notes, base64 dataURL for photos
  from: string        // who left this note / photo caption
  rotation: number    // degrees
  color: string       // note background color
  zIndex: number
  width: number       // px
}

// ─── Constants ────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'portfolio-board-v1'

const NOTE_COLORS = [
  '#FFF3B0', '#FFD166', '#FDCF93',
  '#B5EAD7', '#C7CEEA', '#FFDAC1',
  '#E2F0CB', '#F2C4DE',
]

// ─── State ────────────────────────────────────────────────────────────────────
const items = ref<BoardItem[]>([])
const topZ  = ref(10)

const boardRef     = ref<HTMLElement | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)
const videoRef     = ref<HTMLVideoElement | null>(null)
const canvasRef    = ref<HTMLCanvasElement | null>(null)

const showCamera  = ref(false)
const isDragOver  = ref(false)
const editingId   = ref<string | null>(null)
let   cameraStream: MediaStream | null = null

// Drag-to-reposition state (one item at a time)
const drag = reactive({
  active: false,
  id: '',
  startPx: 0,
  startPy: 0,
  startIx: 0,
  startIy: 0,
})

// ─── Tiny helpers ─────────────────────────────────────────────────────────────
const uid    = () => Math.random().toString(36).slice(2, 9)
const randRot = () => (Math.random() - 0.5) * 9
const randColor = () => NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)] ?? '#FFF3B0'

function bringToFront(item: BoardItem) {
  item.zIndex = ++topZ.value
}

// ─── Persistence ──────────────────────────────────────────────────────────────
function save() {
  // Photos are stored as base64 — fine for localStorage demo;
  // swap this call for an API POST when wiring a real DB.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      items.value = JSON.parse(raw) as BoardItem[]
      topZ.value  = Math.max(10, ...items.value.map(i => i.zIndex))
      return
    }
  } catch { /* ignore corrupt data */ }

  // Seed board with a welcome note
  items.value = [
    {
      id: uid(), kind: 'note',
      x: 40, y: 48,
      content: '📌 Drop a pic or write something!\nDrag me anywhere.',
      from: 'Narongkorn',
      rotation: -3, color: '#FFF3B0',
      zIndex: 1, width: 210,
    },
  ]
}

// ─── Add items ────────────────────────────────────────────────────────────────
function addNote() {
  const board = boardRef.value
  const cx = board ? (board.clientWidth  / 2 - 105 + (Math.random() - 0.5) * 80) : 120
  const cy = board ? (board.clientHeight / 2 -  80 + (Math.random() - 0.5) * 60) : 100
  const item: BoardItem = {
    id: uid(), kind: 'note',
    x: cx, y: cy,
    content: '',
    from: '',
    rotation: randRot(), color: randColor(),
    zIndex: ++topZ.value, width: 210,
  }
  items.value.push(item)
  save()
  nextTick(() => { editingId.value = item.id })
}

function addImageData(dataUrl: string) {
  const board = boardRef.value
  const cx = board ? Math.max(0, Math.random() * (board.clientWidth  - 200)) : 80
  const cy = board ? Math.max(0, Math.random() * (board.clientHeight - 240)) : 80
  items.value.push({
    id: uid(), kind: 'photo',
    x: cx, y: cy,
    content: dataUrl,
    from: '',
    rotation: randRot(), color: '',
    zIndex: ++topZ.value, width: 190,
  })
  save()
}

function removeItem(id: string) {
  items.value = items.value.filter(i => i.id !== id)
  save()
}

function clearAll() {
  if (!confirm('Clear everything on the board?')) return
  items.value = []
  save()
}

// ─── Camera ───────────────────────────────────────────────────────────────────
async function openCamera() {
  showCamera.value = true
  await nextTick()
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
    if (videoRef.value) videoRef.value.srcObject = cameraStream
  } catch {
    alert('Could not access camera.')
    showCamera.value = false
  }
}

function snap() {
  const v = videoRef.value!
  const c = canvasRef.value!
  c.width  = v.videoWidth
  c.height = v.videoHeight
  c.getContext('2d')!.drawImage(v, 0, 0)
  addImageData(c.toDataURL('image/jpeg', 0.85))
  closeCamera()
}

function closeCamera() {
  cameraStream?.getTracks().forEach(t => t.stop())
  cameraStream  = null
  showCamera.value = false
}

// ─── File input / board drop ──────────────────────────────────────────────────
function onFileInput(e: Event) {
  const files = (e.target as HTMLInputElement).files
  if (!files) return
  Array.from(files)
    .filter(f => f.type.startsWith('image/'))
    .forEach(readFile)
  ;(e.target as HTMLInputElement).value = ''
}

function readFile(file: File) {
  const reader = new FileReader()
  reader.onload = e => addImageData(e.target!.result as string)
  reader.readAsDataURL(file)
}

function onBoardDragOver(e: DragEvent) {
  e.preventDefault()
  isDragOver.value = true
}

function onBoardDragLeave() {
  isDragOver.value = false
}

function onBoardDrop(e: DragEvent) {
  e.preventDefault()
  isDragOver.value = false
  const files = e.dataTransfer?.files
  if (files?.length) {
    Array.from(files).filter(f => f.type.startsWith('image/')).forEach(readFile)
  }
}

// ─── Drag to reposition ───────────────────────────────────────────────────────
function onItemPointerDown(e: PointerEvent, item: BoardItem) {
  if (editingId.value === item.id) return          // let textarea capture events
  e.preventDefault()
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  bringToFront(item)
  drag.active  = true
  drag.id      = item.id
  drag.startPx = e.clientX
  drag.startPy = e.clientY
  drag.startIx = item.x
  drag.startIy = item.y
}

function onBoardPointerMove(e: PointerEvent) {
  if (!drag.active) return
  const item = items.value.find(i => i.id === drag.id)
  if (!item || !boardRef.value) return
  const b   = boardRef.value
  const pad = 20
  item.x = Math.max(0, Math.min(b.clientWidth  - item.width - pad, drag.startIx + (e.clientX - drag.startPx)))
  item.y = Math.max(0, Math.min(b.clientHeight - 60,               drag.startIy + (e.clientY - drag.startPy)))
}

function onBoardPointerUp() {
  if (drag.active) { drag.active = false; save() }
}

// ─── Inline edit ─────────────────────────────────────────────────────────────
function startEdit(item: BoardItem) {
  bringToFront(item)
  editingId.value = item.id
}

function stopEdit() {
  editingId.value = null
  save()
}

// Close edit when focus leaves the note card entirely (click outside)
function onNoteFocusOut(e: FocusEvent, item: BoardItem) {
  if (editingId.value !== item.id) return
  const card = e.currentTarget as HTMLElement
  if (!card.contains(e.relatedTarget as Node | null)) stopEdit()
}

// ─── Lifecycle ────────────────────────────────────────────────────────────────
onMounted(load)
onUnmounted(closeCamera)
</script>

<template>
  <section class="py-24 bg-[#111] relative overflow-hidden select-none">
    <!-- Subtle grid lines -->
    <div
      class="absolute inset-0 opacity-[0.04]"
      style="background-image: repeating-linear-gradient(0deg,#C9A227 0,#C9A227 1px,transparent 1px,transparent 64px),repeating-linear-gradient(90deg,#C9A227 0,#C9A227 1px,transparent 1px,transparent 64px);"
    />

    <div class="relative max-w-7xl mx-auto px-4">
      <!-- Section header -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center gap-4 mb-5">
          <span class="h-px w-10 bg-[#C9A227]/40" />
          <span class="text-[#C9A227] text-xs uppercase tracking-[0.35em] font-semibold">The Board</span>
          <span class="h-px w-10 bg-[#C9A227]/40" />
        </div>
        <!-- <h2 class="text-4xl font-bold text-white mb-2">Drop something here</h2> -->
        <!-- <p class="font-thai text-gray-500 text-sm">ปักรูป · เขียนโน้ต · ลากไปได้ทุกที่ ✦</p> -->
      </div>

      <!-- Toolbar -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-4">
        <button
          class="toolbar-btn"
          @click="addNote"
        >
          <span>📝</span> Add note
        </button>
        <button
          class="toolbar-btn"
          @click="openCamera"
        >
          <span>📸</span> Camera
        </button>
        <button
          class="toolbar-btn"
          @click="fileInputRef?.click()"
        >
          <span>🖼️</span> Upload image
        </button>
        <!-- <button
          class="toolbar-btn toolbar-btn--ghost"
          @click="clearAll"
        >
          <span>🗑️</span> Clear
        </button> -->
        <input
          ref="fileInputRef"
          type="file"
          accept="image/*"
          multiple
          class="hidden"
          @change="onFileInput"
        />
      </div>

      <!-- Drop hint -->
      <!-- <p class="text-center text-gray-600 text-xs mb-3">
        or drag &amp; drop images directly onto the board ↓
      </p> -->

      <!-- ── BOARD ── -->
      <div
        ref="boardRef"
        class="board relative rounded-2xl overflow-hidden"
        style="height: 560px;"
        @pointermove="onBoardPointerMove"
        @pointerup="onBoardPointerUp"
        @pointerleave="onBoardPointerUp"
        @dragover="onBoardDragOver"
        @dragleave="onBoardDragLeave"
        @drop="onBoardDrop"
      >
        <!-- Cork texture background -->
        <div class="board-cork absolute inset-0" />

        <!-- Drag-over overlay -->
        <Transition name="fade">
          <div
            v-if="isDragOver"
            class="absolute inset-4 rounded-xl border-2 border-dashed border-[#C9A227] bg-[#C9A227]/10 flex items-center justify-center pointer-events-none z-50"
          >
            <span class="text-[#C9A227] font-bold text-lg">Drop image here</span>
          </div>
        </Transition>

        <!-- Empty state -->
        <div
          v-if="items.length === 0"
          class="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none"
        >
          <span class="text-5xl opacity-30">📋</span>
          <p class="text-gray-500 text-sm">Board is empty — add a note or photo above</p>
        </div>

        <!-- ── ITEMS ── -->
        <div
          v-for="item in items"
          :key="item.id"
          class="board-item absolute"
          :style="{
            left:      item.x + 'px',
            top:       item.y + 'px',
            width:     item.width + 'px',
            transform: `rotate(${item.rotation}deg)`,
            zIndex:    item.zIndex,
            cursor:    drag.active && drag.id === item.id ? 'grabbing' : 'grab',
          }"
          @pointerdown="onItemPointerDown($event, item)"
          @dblclick="item.kind === 'note' && startEdit(item)"
        >
          <!-- Push-pin -->
          <div class="pin absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-red-400 to-red-700 shadow-md shadow-red-900/40 z-10 border-2 border-red-300/40" />

          <!-- Delete button -->
          <button
            class="delete-btn absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#1C1C1E] border border-gray-700 text-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all text-xs leading-none flex items-center justify-center z-20 opacity-0 group-hover:opacity-100"
            @click.stop="removeItem(item.id)"
            title="Remove"
          >×</button>

          <!-- ── NOTE ── -->
          <template v-if="item.kind === 'note'">
            <div
              class="note-card relative rounded shadow-xl shadow-black/40"
              :style="{ backgroundColor: item.color }"
              @focusout="onNoteFocusOut($event, item)"
            >
              <!-- Top fold line -->
              <div class="h-7 w-full rounded-t" :style="{ backgroundColor: item.color, filter: 'brightness(0.88)' }" />

              <!-- Edit mode -->
              <template v-if="editingId === item.id">
                <textarea
                  v-model="item.content"
                  class="note-textarea w-full px-3 pt-1 bg-transparent resize-none text-[#2d2014] text-sm leading-relaxed outline-none font-[Sarabun,sans-serif]"
                  style="min-height: 90px;"
                  autofocus
                  placeholder="Write something…"
                  @keydown.enter.prevent="stopEdit"
                  @keydown.esc="stopEdit"
                  @pointerdown.stop
                />
                <div class="flex items-center gap-1 px-3 pb-2 border-t border-black/10 mt-1">
                  <span class="text-[#2d2014]/50 text-xs">—</span>
                  <input
                    v-model="item.from"
                    class="flex-1 bg-transparent text-xs text-[#2d2014]/70 outline-none placeholder:text-[#2d2014]/30 font-[Sarabun,sans-serif]"
                    placeholder="your name"
                    @keydown.enter="stopEdit"
                    @keydown.esc="stopEdit"
                    @pointerdown.stop
                  />
                </div>
              </template>

              <!-- Read mode -->
              <template v-else>
                <div
                  class="note-text px-3 pt-1 text-[#2d2014] text-sm leading-relaxed whitespace-pre-wrap min-h-[90px] font-[Sarabun,sans-serif]"
                >
                  {{ item.content || '(empty — double-click to edit)' }}
                </div>
                <div v-if="item.from" class="px-3 pb-2 border-t border-black/10 mt-1">
                  <span class="text-[#2d2014]/50 text-xs italic">— {{ item.from }}</span>
                </div>
                <div v-else class="pb-2" />
              </template>
            </div>
          </template>

          <!-- ── PHOTO ── -->
          <template v-else>
            <div class="photo-card bg-white p-2 pb-2 shadow-xl shadow-black/50 rounded">
              <img
                :src="item.content"
                class="w-full block rounded-sm object-cover pointer-events-none"
                style="max-height: 200px;"
                draggable="false"
              />
              <!-- Photo caption / from -->
              <div
                v-if="editingId === item.id"
                class="flex items-center gap-1 pt-1.5 pb-0.5"
                @pointerdown.stop
              >
                <span class="text-gray-400 text-[10px]">—</span>
                <input
                  v-model="item.from"
                  class="flex-1 text-[10px] text-gray-500 outline-none placeholder:text-gray-300 bg-transparent font-[Sarabun,sans-serif]"
                  placeholder="your name"
                  @keydown.esc="stopEdit"
                  @pointerdown.stop
                />
                <button
                  class="text-[10px] text-gray-400 hover:text-gray-700"
                  @click.stop="stopEdit"
                  @pointerdown.stop
                >✓</button>
              </div>
              <div v-else class="h-6 flex items-center px-0.5">
                <span
                  class="text-[10px] text-gray-400 italic cursor-text"
                  @dblclick.stop="startEdit(item)"
                >{{ item.from ? `— ${item.from}` : 'double-click to add name' }}</span>
              </div>
            </div>
          </template>
        </div>
      </div>

      <!-- Board legend -->
      <!-- <p class="text-center text-gray-700 text-xs mt-3">
        Double-click a note to edit · Drag to reposition · Positions saved locally
      </p> -->
    </div>

    <!-- ── CAMERA MODAL ── -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="showCamera"
          class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999]"
          @click.self="closeCamera"
        >
          <div class="bg-[#1a1a1a] rounded-2xl p-5 flex flex-col items-center gap-4 shadow-2xl border border-[#C9A227]/30 w-[90vw] max-w-md">
            <h3 class="text-white font-bold text-lg">📸 Take a photo</h3>
            <video
              ref="videoRef"
              autoplay
              playsinline
              muted
              class="w-full rounded-xl bg-black"
              style="max-height: 300px; transform: scaleX(-1);"
            />
            <canvas ref="canvasRef" class="hidden" />
            <div class="flex gap-3">
              <button
                class="px-6 py-2.5 bg-[#C9A227] text-[#1C1C1E] font-bold rounded-full text-sm hover:brightness-110 active:scale-95 transition-all"
                @click="snap"
              >
                📸 Snap
              </button>
              <button
                class="px-6 py-2.5 bg-[#2a2a2a] text-gray-400 font-medium rounded-full text-sm hover:text-white transition-colors"
                @click="closeCamera"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
/* ── Cork board ─────────────────────────────────────────────────────────────── */
.board {
  border: 6px solid #5c3d1a;
  box-shadow: 0 0 0 2px #3a2208, 0 20px 60px rgba(0,0,0,0.7), inset 0 0 80px rgba(0,0,0,0.25);
}

.board-cork {
  background-color: #8B6530;
  background-image:
    radial-gradient(circle at 15% 25%, rgba(100,65,20,0.5) 2px, transparent 2px),
    radial-gradient(circle at 75% 55%, rgba(70,45,15,0.4) 1.5px, transparent 1.5px),
    radial-gradient(circle at 40% 80%, rgba(140,100,40,0.35) 2.5px, transparent 2.5px),
    radial-gradient(circle at 88% 15%, rgba(60,40,10,0.4) 1px, transparent 1px),
    radial-gradient(circle at 55% 40%, rgba(110,75,30,0.3) 3px, transparent 3px),
    radial-gradient(circle at 25% 65%, rgba(80,50,15,0.45) 1.5px, transparent 1.5px);
  background-size: 60px 60px, 80px 80px, 70px 70px, 50px 50px, 90px 90px, 65px 65px;
}

/* ── Toolbar ─────────────────────────────────────────────────────────────────── */
.toolbar-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.15s ease;
  background: #1e1e1e;
  color: #e0e0e0;
  border: 1px solid #333;
}
.toolbar-btn:hover {
  background: #C9A227;
  color: #1C1C1E;
  border-color: #C9A227;
}
.toolbar-btn:active {
  transform: scale(0.95);
}
.toolbar-btn--ghost {
  color: #555;
  border-color: #222;
}
.toolbar-btn--ghost:hover {
  background: #3a1414;
  color: #e05555;
  border-color: #5a2020;
}

/* ── Board items ──────────────────────────────────────────────────────────────── */
.board-item {
  touch-action: none;
}
.board-item:hover .delete-btn {
  opacity: 1 !important;
}

/* Note card fold effect */
.note-card::before {
  content: '';
  position: absolute;
  bottom: 0;
  right: 0;
  width: 18px;
  height: 18px;
  background: linear-gradient(225deg, rgba(0,0,0,0.15) 50%, transparent 50%);
  border-radius: 0 0 4px 0;
}

/* Photo card tape strip at top */
.photo-card::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 18px;
  background: rgba(255,255,240,0.55);
  border-radius: 2px;
  backdrop-filter: blur(2px);
}
.photo-card {
  position: relative;
}

/* ── Transitions ─────────────────────────────────────────────────────────────── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from,  .fade-leave-to      { opacity: 0; }
</style>
