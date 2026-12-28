export const DUNGEON_COLS = 44
export const DUNGEON_ROWS = 26
export const TILE_SIZE = 8

export const TILE = {
  void: 0,
  wall: 1,
  floor: 2,
  corridor: 3,
} as const

export interface DungeonParams {
  size: number
  enemyDensity: number
  trapFrequency: number
  loreDepth: number
}

export type EntityKind = 'player' | 'exit' | 'torch' | 'enemy' | 'trap' | 'lore'

export interface DungeonEntity {
  kind: EntityKind
  x: number
  y: number
  variant: number
}

export interface DungeonRoom {
  x: number
  y: number
  w: number
  h: number
  cx: number
  cy: number
}

export interface DungeonCounts {
  rooms: number
  enemies: number
  traps: number
  lore: number
}

export interface DungeonMap {
  cols: number
  rows: number
  tiles: Uint8Array
  rooms: DungeonRoom[]
  entities: DungeonEntity[]
  seed: number
  seedLabel: string
  counts: DungeonCounts
}

function mulberry32(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0)) / 100
}

export function getSeedLabel(seed: number) {
  return `DV-${(seed >>> 0).toString(16).toUpperCase().padStart(4, '0').slice(-4)}`
}

export function generateDungeon(params: DungeonParams, seed: number): DungeonMap {
  const cols = DUNGEON_COLS
  const rows = DUNGEON_ROWS
  const rng = mulberry32(seed)
  const tiles = new Uint8Array(cols * rows)
  const index = (x: number, y: number) => y * cols + x
  const inBounds = (x: number, y: number) => x >= 0 && x < cols && y >= 0 && y < rows

  const size = clampPercent(params.size)
  const enemyDensity = clampPercent(params.enemyDensity)
  const trapFrequency = clampPercent(params.trapFrequency)
  const loreDepth = clampPercent(params.loreDepth)

  // Rooms are laid out first, then linked by corridors and wrapped in walls.
  const targetRooms = 4 + Math.round(size * 12)
  const rooms: DungeonRoom[] = []

  for (let attempt = 0; attempt < 700 && rooms.length < targetRooms; attempt++) {
    const w = 4 + Math.floor(rng() * 4)
    const h = 3 + Math.floor(rng() * 3)
    const x = 2 + Math.floor(rng() * (cols - w - 4))
    const y = 2 + Math.floor(rng() * (rows - h - 4))

    // Keeping one empty tile between rooms leaves space for shared walls.
    const overlaps = rooms.some(
      (room) => x <= room.x + room.w && x + w >= room.x && y <= room.y + room.h && y + h >= room.y,
    )
    if (overlaps) continue

    rooms.push({ x, y, w, h, cx: x + Math.floor(w / 2), cy: y + Math.floor(h / 2) })
  }

  for (const room of rooms) {
    for (let y = room.y; y < room.y + room.h; y++) {
      for (let x = room.x; x < room.x + room.w; x++) {
        tiles[index(x, y)] = TILE.floor
      }
    }
  }

  const carveCorridor = (from: DungeonRoom, to: DungeonRoom) => {
    let x = from.cx
    let y = from.cy

    const stepX = () => {
      while (x !== to.cx) {
        x += Math.sign(to.cx - x)
        if (tiles[index(x, y)] === TILE.void) tiles[index(x, y)] = TILE.corridor
      }
    }

    const stepY = () => {
      while (y !== to.cy) {
        y += Math.sign(to.cy - y)
        if (tiles[index(x, y)] === TILE.void) tiles[index(x, y)] = TILE.corridor
      }
    }

    if (rng() > 0.5) {
      stepX()
      stepY()
    } else {
      stepY()
      stepX()
    }
  }

  // Grow a chain by repeatedly attaching the closest unconnected room.
  const connected = [rooms[0]]
  const pending = rooms.slice(1)
  while (pending.length > 0) {
    let bestFrom = 0
    let bestTo = 0
    let bestDistance = Number.POSITIVE_INFINITY

    for (let i = 0; i < connected.length; i++) {
      for (let j = 0; j < pending.length; j++) {
        const distance =
          Math.abs(connected[i].cx - pending[j].cx) + Math.abs(connected[i].cy - pending[j].cy)
        if (distance < bestDistance) {
          bestDistance = distance
          bestFrom = i
          bestTo = j
        }
      }
    }

    const next = pending.splice(bestTo, 1)[0]
    carveCorridor(connected[bestFrom], next)
    connected.push(next)
  }

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (tiles[index(x, y)] !== TILE.void) continue

      let touchesFloor = false
      for (let dy = -1; dy <= 1 && !touchesFloor; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue
          const nx = x + dx
          const ny = y + dy
          if (!inBounds(nx, ny)) continue
          if (tiles[index(nx, ny)] === TILE.floor || tiles[index(nx, ny)] === TILE.corridor) {
            touchesFloor = true
            break
          }
        }
      }

      if (touchesFloor) tiles[index(x, y)] = TILE.wall
    }
  }

  const entities: DungeonEntity[] = []
  const occupied = new Set<number>()
  const key = (x: number, y: number) => y * cols + x

  const playerRoom = rooms[0]
  const exitRoom = rooms[rooms.length - 1]
  const playerX = playerRoom.cx
  const playerY = playerRoom.cy
  const exitX = exitRoom.cx
  const exitY = exitRoom.cy

  occupied.add(key(playerX, playerY))
  occupied.add(key(exitX, exitY))
  entities.push({ kind: 'player', x: playerX, y: playerY, variant: 0 })
  entities.push({ kind: 'exit', x: exitX, y: exitY, variant: 0 })

  const nearbyPlayer = (x: number, y: number) =>
    Math.abs(x - playerX) + Math.abs(y - playerY) <= 3

  const torchTiles = new Set<number>()
  for (const room of rooms) {
    const candidates: Array<[number, number]> = []

    for (let x = room.x + 1; x < room.x + room.w - 1; x++) {
      candidates.push([x, room.y - 1], [x, room.y + room.h])
    }
    for (let y = room.y + 1; y < room.y + room.h - 1; y++) {
      candidates.push([room.x - 1, y], [room.x + room.w, y])
    }

    const wallCandidates = candidates.filter(
      ([x, y]) => inBounds(x, y) && tiles[index(x, y)] === TILE.wall && !torchTiles.has(key(x, y)),
    )

    for (let i = wallCandidates.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[wallCandidates[i], wallCandidates[j]] = [wallCandidates[j], wallCandidates[i]]
    }

    const torchCount = Math.min(wallCandidates.length, 1 + (rng() > 0.45 ? 1 : 0))
    for (let i = 0; i < torchCount; i++) {
      const [x, y] = wallCandidates[i]
      torchTiles.add(key(x, y))
      entities.push({ kind: 'torch', x, y, variant: i })
    }
  }

  const placeOnFloor = (allowStartRoom: boolean): [number, number] | null => {
    for (let attempt = 0; attempt < 80; attempt++) {
      const room = rooms[Math.floor(rng() * rooms.length)]
      if (!allowStartRoom && room === playerRoom) continue

      const x = room.x + Math.floor(rng() * room.w)
      const y = room.y + Math.floor(rng() * room.h)
      if (occupied.has(key(x, y)) || nearbyPlayer(x, y)) continue
      return [x, y]
    }
    return null
  }

  const enemyCount = Math.round((rooms.length * 3 + 2) * enemyDensity)
  for (let i = 0; i < enemyCount; i++) {
    const position = placeOnFloor(false)
    if (!position) break
    const [x, y] = position
    occupied.add(key(x, y))
    entities.push({ kind: 'enemy', x, y, variant: Math.floor(rng() * 3) })
  }

  const trapCount = Math.round((rooms.length * 2.2 + 3) * trapFrequency)
  for (let i = 0; i < trapCount; i++) {
    const position = placeOnFloor(false)
    if (!position) break
    const [x, y] = position
    occupied.add(key(x, y))
    entities.push({ kind: 'trap', x, y, variant: 0 })
  }

  const loreCount = Math.min(18, Math.round((rooms.length * 1.1 + 1) * loreDepth))
  for (let i = 0; i < loreCount; i++) {
    const position = placeOnFloor(true)
    if (!position) break
    const [x, y] = position
    occupied.add(key(x, y))
    entities.push({ kind: 'lore', x, y, variant: 0 })
  }

  const counts: DungeonCounts = {
    rooms: rooms.length,
    enemies: entities.filter((entity) => entity.kind === 'enemy').length,
    traps: entities.filter((entity) => entity.kind === 'trap').length,
    lore: entities.filter((entity) => entity.kind === 'lore').length,
  }

  return {
    cols,
    rows,
    tiles,
    rooms,
    entities,
    seed: seed >>> 0,
    seedLabel: getSeedLabel(seed),
    counts,
  }
}
