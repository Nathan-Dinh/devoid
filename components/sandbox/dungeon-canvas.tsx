'use client'

import { useEffect, useRef } from 'react'
import {
  DUNGEON_COLS,
  DUNGEON_ROWS,
  TILE,
  TILE_SIZE,
  type DungeonEntity,
  type DungeonMap,
} from '@/lib/dungeon'

const WIDTH = DUNGEON_COLS * TILE_SIZE
const HEIGHT = DUNGEON_ROWS * TILE_SIZE

const COLORS = {
  void: '#050404',
  voidSpeck: '#0b0907',
  floor: '#110e0a',
  floorAlt: '#16120d',
  floorSpeck: '#241c11',
  corridor: '#0c0a07',
  corridorSpeck: '#19130d',
  wall: '#251e16',
  wallHi: '#4a3a25',
  wallMid: '#35291c',
  wallDark: '#18130e',
  torch: '#f2b84b',
  torchBright: '#ffd36e',
  ember: '#e5572d',
  emberDark: '#8f341c',
  bone: '#efe6d4',
} as const

function hash(x: number, y: number) {
  let h = Math.imul(x + 17, 374761393) + Math.imul(y + 31, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function fill(
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  w = 1,
  h = 1,
) {
  ctx.fillStyle = color
  ctx.fillRect(x, y, w, h)
}

function drawExit(ctx: CanvasRenderingContext2D, px: number, py: number) {
  fill(ctx, COLORS.void, px + 1, py + 1, 6, 6)
  fill(ctx, COLORS.wallMid, px + 1, py + 1, 6, 1)
  fill(ctx, COLORS.wallMid, px + 1, py + 6, 6, 1)
  fill(ctx, COLORS.wallMid, px + 1, py + 1, 1, 6)
  fill(ctx, COLORS.wallMid, px + 6, py + 1, 1, 6)
  fill(ctx, COLORS.torch, px + 2, py + 2, 4, 1)
  fill(ctx, COLORS.torch, px + 3, py + 3, 3, 1)
  fill(ctx, COLORS.torch, px + 4, py + 4, 2, 1)
  fill(ctx, COLORS.ember, px + 5, py + 5, 1, 1)
  fill(ctx, COLORS.torchBright, px + 2, py + 2, 1, 1)
}

function drawLore(ctx: CanvasRenderingContext2D, px: number, py: number) {
  fill(ctx, COLORS.void, px + 1, py + 1, 5, 6)
  fill(ctx, COLORS.bone, px + 2, py + 1, 4, 5)
  fill(ctx, COLORS.wallDark, px + 3, py + 2, 2, 1)
  fill(ctx, COLORS.torch, px + 3, py + 3, 2, 1)
  fill(ctx, COLORS.torch, px + 4, py + 4, 1, 1)
  fill(ctx, COLORS.ember, px + 3, py + 4, 1, 1)
  fill(ctx, COLORS.wallDark, px + 2, py + 6, 4, 1)
}

function drawTrap(ctx: CanvasRenderingContext2D, px: number, py: number) {
  fill(ctx, COLORS.wallDark, px + 1, py + 6, 6, 1)
  fill(ctx, COLORS.ember, px + 2, py + 4, 1, 2)
  fill(ctx, COLORS.ember, px + 4, py + 3, 1, 3)
  fill(ctx, COLORS.ember, px + 6, py + 4, 1, 2)
  fill(ctx, COLORS.torchBright, px + 2, py + 4, 1, 1)
  fill(ctx, COLORS.torchBright, px + 4, py + 3, 1, 1)
  fill(ctx, COLORS.torchBright, px + 6, py + 4, 1, 1)
}

function drawTorch(ctx: CanvasRenderingContext2D, px: number, py: number) {
  fill(ctx, COLORS.wallDark, px + 3, py + 5, 2, 2)
  fill(ctx, COLORS.ember, px + 3, py + 2, 2, 1)
  fill(ctx, COLORS.ember, px + 2, py + 3, 4, 1)
  fill(ctx, COLORS.ember, px + 3, py + 4, 2, 1)
  fill(ctx, COLORS.torch, px + 3, py + 3, 2, 2)
  fill(ctx, COLORS.torchBright, px + 4, py + 1, 1, 2)
  fill(ctx, COLORS.torchBright, px + 4, py + 3, 1, 1)
}

function drawEnemy(ctx: CanvasRenderingContext2D, px: number, py: number, variant: number) {
  if (variant === 1) {
    // Watcher: a one-eyed diamond of ember light.
    fill(ctx, COLORS.void, px + 2, py + 1, 4, 6)
    fill(ctx, COLORS.ember, px + 3, py + 1, 2, 1)
    fill(ctx, COLORS.ember, px + 2, py + 2, 4, 1)
    fill(ctx, COLORS.ember, px + 1, py + 3, 6, 2)
    fill(ctx, COLORS.ember, px + 2, py + 5, 4, 1)
    fill(ctx, COLORS.ember, px + 3, py + 6, 2, 1)
    fill(ctx, COLORS.bone, px + 3, py + 3, 2, 2)
    fill(ctx, COLORS.void, px + 4, py + 4, 1, 1)
    fill(ctx, COLORS.torchBright, px + 3, py + 3, 1, 1)
    return
  }

  if (variant === 2) {
    // Husk: a bone-masked bruiser.
    fill(ctx, COLORS.void, px + 1, py + 1, 6, 6)
    fill(ctx, COLORS.bone, px + 2, py + 1, 4, 3)
    fill(ctx, COLORS.void, px + 3, py + 2, 1, 1)
    fill(ctx, COLORS.void, px + 5, py + 2, 1, 1)
    fill(ctx, COLORS.wallDark, px + 3, py + 3, 2, 1)
    fill(ctx, COLORS.ember, px + 2, py + 4, 4, 2)
    fill(ctx, COLORS.emberDark, px + 1, py + 4, 1, 2)
    fill(ctx, COLORS.emberDark, px + 6, py + 4, 1, 2)
    fill(ctx, COLORS.emberDark, px + 2, py + 6, 1, 1)
    fill(ctx, COLORS.emberDark, px + 5, py + 6, 1, 1)
    return
  }

  // Crawler: a low ember imp.
  fill(ctx, COLORS.void, px + 1, py + 2, 5, 5)
  fill(ctx, COLORS.ember, px + 1, py + 3, 5, 3)
  fill(ctx, COLORS.ember, px + 1, py + 2, 1, 2)
  fill(ctx, COLORS.ember, px + 5, py + 2, 1, 2)
  fill(ctx, COLORS.emberDark, px + 2, py + 6, 1, 1)
  fill(ctx, COLORS.emberDark, px + 4, py + 6, 1, 1)
  fill(ctx, COLORS.torchBright, px + 2, py + 4, 1, 1)
  fill(ctx, COLORS.torchBright, px + 4, py + 4, 1, 1)
  fill(ctx, COLORS.void, px + 3, py + 5, 2, 1)
}

function drawPlayer(ctx: CanvasRenderingContext2D, px: number, py: number) {
  fill(ctx, COLORS.void, px + 1, py + 1, 6, 6)
  fill(ctx, COLORS.bone, px + 2, py + 1, 3, 2)
  fill(ctx, COLORS.bone, px + 1, py + 2, 1, 2)
  fill(ctx, COLORS.bone, px + 5, py + 2, 1, 2)
  fill(ctx, COLORS.bone, px + 2, py + 3, 3, 1)
  fill(ctx, COLORS.wallDark, px + 3, py + 2, 1, 2)
  fill(ctx, COLORS.ember, px + 2, py + 4, 3, 2)
  fill(ctx, COLORS.emberDark, px + 2, py + 6, 1, 1)
  fill(ctx, COLORS.emberDark, px + 4, py + 6, 1, 1)
  fill(ctx, COLORS.torch, px + 6, py + 4, 1, 2)
  fill(ctx, COLORS.torchBright, px + 6, py + 4, 1, 1)
}

function drawEntity(ctx: CanvasRenderingContext2D, entity: DungeonEntity) {
  const px = entity.x * TILE_SIZE
  const py = entity.y * TILE_SIZE

  switch (entity.kind) {
    case 'exit':
      drawExit(ctx, px, py)
      break
    case 'lore':
      drawLore(ctx, px, py)
      break
    case 'trap':
      drawTrap(ctx, px, py)
      break
    case 'enemy':
      drawEnemy(ctx, px, py, entity.variant)
      break
    case 'torch':
      drawTorch(ctx, px, py)
      break
    case 'player':
      drawPlayer(ctx, px, py)
      break
  }
}

function addGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  alpha: number,
) {
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
  gradient.addColorStop(0, `rgba(242, 184, 75, ${alpha})`)
  gradient.addColorStop(0.45, `rgba(229, 87, 45, ${alpha * 0.35})`)
  gradient.addColorStop(1, 'rgba(229, 87, 45, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)
}

function drawDungeon(ctx: CanvasRenderingContext2D, map: DungeonMap) {
  ctx.imageSmoothingEnabled = false
  ctx.clearRect(0, 0, WIDTH, HEIGHT)
  ctx.fillStyle = COLORS.void
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  for (let i = 0; i < 85; i++) {
    const x = Math.floor(hash(i, 3) * WIDTH)
    const y = Math.floor(hash(i, 11) * HEIGHT)
    fill(ctx, i % 5 === 0 ? COLORS.voidSpeck : COLORS.void, x, y, 1, 1)
  }

  const tileAt = (x: number, y: number) => {
    if (x < 0 || x >= map.cols || y < 0 || y >= map.rows) return TILE.void
    return map.tiles[y * map.cols + x]
  }

  for (let y = 0; y < map.rows; y++) {
    for (let x = 0; x < map.cols; x++) {
      const tile = map.tiles[y * map.cols + x]
      if (tile === TILE.void) continue

      const px = x * TILE_SIZE
      const py = y * TILE_SIZE
      const roll = hash(x, y)

      if (tile === TILE.wall) {
        const above = tileAt(x, y - 1)
        const left = tileAt(x - 1, y)
        const right = tileAt(x + 1, y)
        const below = tileAt(x, y + 1)

        fill(ctx, COLORS.wall, px, py, 8, 8)

        if (above !== TILE.wall) {
          fill(ctx, COLORS.wallHi, px, py, 8, 2)
        } else {
          fill(
            ctx,
            COLORS.wallDark,
            px + 2 + ((x + y) % 3) * 2,
            py + 3 + (y % 2) * 2,
            3,
            1,
          )
        }

        if (left !== TILE.wall) fill(ctx, COLORS.wallMid, px, py, 1, 8)
        if (right !== TILE.wall) fill(ctx, COLORS.wallDark, px + 7, py + 2, 1, 6)
        if (below !== TILE.wall) fill(ctx, COLORS.wallDark, px, py + 7, 8, 1)
        continue
      }

      const isRoom = tile === TILE.floor
      fill(ctx, isRoom ? COLORS.floor : COLORS.corridor, px, py, 8, 8)

      if (tileAt(x, y - 1) === TILE.wall) fill(ctx, COLORS.void, px, py, 8, 1)

      if (isRoom) {
        if (roll > 0.74) {
          fill(ctx, COLORS.floorAlt, px + (Math.floor(roll * 97) % 6), py + (Math.floor(roll * 53) % 6), 2, 1)
        } else if (roll > 0.52) {
          fill(ctx, COLORS.floorSpeck, px + (Math.floor(roll * 89) % 7), py + (Math.floor(roll * 61) % 7), 1, 1)
        }
      } else if (roll > 0.64) {
        fill(ctx, COLORS.corridorSpeck, px + (Math.floor(roll * 83) % 7), py + (Math.floor(roll * 59) % 7), 1, 1)
      }
    }
  }

  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  for (const entity of map.entities) {
    if (entity.kind === 'torch') {
      addGlow(ctx, entity.x * TILE_SIZE + 4, entity.y * TILE_SIZE + 3.5, 26, 0.26)
    } else if (entity.kind === 'player') {
      addGlow(ctx, entity.x * TILE_SIZE + 5, entity.y * TILE_SIZE + 5, 22, 0.16)
    } else if (entity.kind === 'exit') {
      addGlow(ctx, entity.x * TILE_SIZE + 4, entity.y * TILE_SIZE + 4, 20, 0.15)
    }
  }
  ctx.restore()

  const drawOrder: DungeonEntity['kind'][] = ['exit', 'lore', 'trap', 'torch', 'enemy', 'player']
  for (const kind of drawOrder) {
    for (const entity of map.entities) {
      if (entity.kind === kind) drawEntity(ctx, entity)
    }
  }

  const vignette = ctx.createRadialGradient(
    WIDTH / 2,
    HEIGHT / 2,
    HEIGHT * 0.2,
    WIDTH / 2,
    HEIGHT / 2,
    WIDTH * 0.66,
  )
  vignette.addColorStop(0, 'rgba(5, 4, 4, 0)')
  vignette.addColorStop(0.72, 'rgba(5, 4, 4, 0.16)')
  vignette.addColorStop(1, 'rgba(5, 4, 4, 0.66)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
}

export function DungeonCanvas({ dungeon }: { dungeon: DungeonMap }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const context = canvasRef.current?.getContext('2d')
    if (!context) return
    drawDungeon(context, dungeon)
  }, [dungeon])

  const { rooms, enemies, traps, lore } = dungeon.counts
  const summary = `${rooms} rooms, ${enemies} ${enemies === 1 ? 'enemy' : 'enemies'}, ${traps} ${
    traps === 1 ? 'trap' : 'traps'
  }, and ${lore} ${lore === 1 ? 'lore fragment' : 'lore fragments'}`

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      role="img"
      aria-label={`Live dungeon preview for seed ${dungeon.seedLabel}: ${summary}.`}
      className="block h-auto w-full [image-rendering:pixelated]"
    >
      Live dungeon preview for seed {dungeon.seedLabel}: {summary}.
    </canvas>
  )
}
