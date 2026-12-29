import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(process.cwd(), 'src/components')
const components = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter(file => file.endsWith('.vue'))
const buttonTag = /<button((?:\s+[^\s"=>/]+(?:="[^"]*")?)*)\s*>/g

describe('clickable elements', () => {
  // Tailwind v4 leaves native buttons with the default arrow.
  it('finds buttons to check', () => {
    const buttons = components.flatMap(file => [...readFileSync(join(root, file), 'utf8').matchAll(buttonTag)])

    expect(buttons.length).toBeGreaterThan(10)
  })

  it.each(components)('%s gives its native buttons a pointer cursor', (file) => {
    const buttons = [...readFileSync(join(root, file), 'utf8').matchAll(buttonTag)]

    for (const [, attributes] of buttons) {
      expect(attributes).toContain('cursor-pointer')
    }
  })
})
