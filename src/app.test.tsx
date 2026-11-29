import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { KEY_GATES, KEY_MILESTONES, __reloadForTests } from './progress/store'
import { routes } from './router'
import { setShortcutsOn } from './prefs'

const renderAt = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

beforeEach(() => {
  localStorage.clear()
  __reloadForTests()
})

describe('Today', () => {
  it('shows the first open milestone with its sign-off action', async () => {
    renderAt('/')
    expect(await screen.findByRole('heading', { level: 1, name: /M01/ })).toBeInTheDocument()
    // Two buttons in the DOM (Result + phone sticky bar); CSS shows exactly one per width.
    expect(screen.getAllByRole('button', { name: /Sign off M01/ })).toHaveLength(2)
    expect(screen.getAllByText('0/14').length).toBeGreaterThan(0)
  })

  it('stamps a sign-off in place, keeps the entry on screen, and updates the tally', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click((await screen.findAllByRole('button', { name: /Sign off M01/ }))[0])
    expect(screen.getByRole('heading', { level: 1, name: /M01/ })).toBeInTheDocument()
    expect(screen.getByText(/Signed off \d{4}-\d{2}-\d{2}/)).toBeInTheDocument()
    expect(screen.getAllByText('1/14').length).toBeGreaterThan(0)
    // Result section + the sticky confirmation bar each offer the next entry.
    expect(screen.getAllByRole('link', { name: /Next: M02/ }).length).toBeGreaterThan(0)
    expect(JSON.parse(localStorage.getItem(KEY_MILESTONES)!)).toEqual([1])
    // The pressed button is gone, so focus moves to the new state and the change is announced.
    expect(screen.getByText(/^M01 signed off \d{4}-\d{2}-\d{2}\.$/)).toBeInTheDocument()
    expect(document.activeElement).not.toBe(document.body)
  })

  it('undoes a sign-off, restoring the action', async () => {
    const user = userEvent.setup()
    renderAt('/m/03')
    await user.click((await screen.findAllByRole('button', { name: /Sign off M03/ }))[0])
    await user.click(screen.getByRole('button', { name: 'Undo sign-off' }))
    expect(screen.getByText('M03 sign-off undone.')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Sign off M03/ })).toHaveLength(2)
  })

  it('signs off with the "s" key only while keyboard shortcuts are on', async () => {
    const user = userEvent.setup()
    renderAt('/m/03')
    await screen.findByRole('heading', { level: 1, name: /M03/ })
    setShortcutsOn(false)
    await user.keyboard('s')
    expect(localStorage.getItem(KEY_MILESTONES)).toBeNull()
    setShortcutsOn(true)
    await user.keyboard('s')
    expect(JSON.parse(localStorage.getItem(KEY_MILESTONES)!)).toEqual([3])
  })

  it('hands over to the gate when a sign-off completes it', async () => {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify([1, 2, 3, 4]))
    __reloadForTests()
    const user = userEvent.setup()
    renderAt('/m/05')
    await user.click((await screen.findAllByRole('button', { name: /Sign off M05/ }))[0])
    expect(screen.getAllByRole('link', { name: /Next: ship G1/ }).length).toBeGreaterThan(0)
    expect(screen.queryByRole('link', { name: /Next: M06/ })).not.toBeInTheDocument()
  })

  it('asks before removing a sign-off that is already part of the record', async () => {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify([3]))
    __reloadForTests()
    const user = userEvent.setup()
    renderAt('/m/03')
    await user.click(await screen.findByRole('button', { name: 'Remove sign-off…' }))
    expect(screen.queryByRole('button', { name: 'Undo sign-off' })).not.toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(KEY_MILESTONES)!)).toEqual([3])
    await user.click(screen.getByRole('button', { name: 'Remove sign-off' }))
    expect(JSON.parse(localStorage.getItem(KEY_MILESTONES)!)).toEqual([])
  })

  it('lists only the dated facts that apply to the entry', async () => {
    renderAt('/m/11')
    await screen.findByRole('heading', { level: 1, name: /M11/ })
    expect(screen.getAllByRole('heading', { name: /LangChain Academy & Anthropic Academy/ }).length).toBeGreaterThan(0)
    expect(screen.queryByRole('heading', { name: /Ollama Local Runtime/ })).not.toBeInTheDocument()
  })

  it('puts a ready gate ahead of the next milestone (proof before more study)', async () => {
    localStorage.setItem(KEY_MILESTONES, JSON.stringify([1, 2, 3, 4, 5]))
    __reloadForTests()
    renderAt('/')
    expect(await screen.findByRole('heading', { level: 1, name: /G1/ })).toBeInTheDocument()
    const user = userEvent.setup()
    await user.click(screen.getAllByRole('button', { name: /Ship G1/ })[0])
    expect(JSON.parse(localStorage.getItem(KEY_GATES)!)).toEqual(['gate-1'])
  })
})

describe('Index', () => {
  it('dims non-matching entries without reordering or removing them', async () => {
    renderAt('/index?q=vector')
    const rows = (await screen.findByRole('table')).querySelectorAll('tbody tr')
    expect(rows).toHaveLength(14)
    expect([...rows].map((r) => r.querySelector('td')!.textContent)).toEqual(
      Array.from({ length: 14 }, (_, i) => `M${String(i + 1).padStart(2, '0')}`),
    )
    const matching = [...rows].filter((r) => r.getAttribute('data-match') === 'true')
    expect(matching.length).toBeGreaterThan(0)
    expect(matching.length).toBeLessThan(14)
    expect(screen.getByRole('status')).toHaveTextContent(/of 14 entries match/)
  })
})

describe('Routing', () => {
  it('opens an entry by its stable code and reports unknown codes', async () => {
    renderAt('/m/06')
    expect(await screen.findByRole('heading', { level: 1, name: /M06/ })).toBeInTheDocument()
  })

  it('shows a notebook-styled message for an unknown entry', async () => {
    renderAt('/m/99')
    expect(await screen.findByRole('heading', { level: 1, name: /no entry M99/i })).toBeInTheDocument()
  })

  it('marks a layer’s milestones in the index rail', async () => {
    renderAt('/architecture?layer=L4')
    const rail = (await screen.findAllByRole('navigation', { name: 'Notebook index' }))[0]
    expect(within(rail).getByText(/Marked: the 2 entries in L4/)).toBeInTheDocument()
  })
})
