// Saves design systems as files on your Mac, one file per system:
// ~/Library/Application Support/@oblivion/app/systems/<name>.json
import { app } from 'electron'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import type { DesignSystem } from '@oblivion/shared'

function folder(): string {
  const dir = join(app.getPath('userData'), 'systems')
  mkdirSync(dir, { recursive: true })
  return dir
}

export function listSystems(): DesignSystem[] {
  return readdirSync(folder())
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      try {
        return JSON.parse(readFileSync(join(folder(), f), 'utf8')) as DesignSystem
      } catch {
        return null
      }
    })
    .filter((d): d is DesignSystem => d !== null)
    .sort((a, b) => (b.source?.registeredAt ?? '').localeCompare(a.source?.registeredAt ?? ''))
}

export function getSystem(id: string): DesignSystem | undefined {
  const file = join(folder(), `${id}.json`)
  return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as DesignSystem) : undefined
}

export function saveSystem(ds: DesignSystem): DesignSystem {
  writeFileSync(join(folder(), `${ds.id}.json`), JSON.stringify(ds, null, 2))
  return ds
}

export function systemsFolder(): string {
  return folder()
}
