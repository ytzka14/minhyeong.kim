import { lazy } from 'react'
import type { ToyProject } from './toyProjects'

// The full toy project list. Nothing imports this file while the Toy Projects
// tab is hidden (see SHOW_TOY_PROJECTS in ./toyProjects.ts), so the toys and
// their web workers are left out of the build. It is still type-checked.
//
// Add toy projects here as they are integrated into the homepage.
// Each integrated project lives in src/toys/<slug>/ with its CSS scoped under its own root class.
export const allToyProjects: ToyProject[] = [
  {
    slug: 'torus-chess',
    title: 'Torus Chess',
    description:
      'Chess on a 14 × 8 board that wraps around in both directions. Play against a computer opponent at four difficulty levels, or with a friend on one screen.',
    tags: ['Torus', 'Chess', 'Game AI', 'AI Generated Code'],
    component: lazy(() => import('./toys/torus-chess/TorusChess')),
  },
  {
    slug: 'torus-minesweeper',
    title: 'Torus Minesweeper',
    description:
      'Minesweeper on a grid that wraps around in both directions, so there are no edges or corners and every cell has exactly eight neighbours. Includes a spinning 3D view of the minefield.',
    tags: ['Torus', 'Minesweeper', 'AI Generated Code'],
    component: lazy(() => import('./toys/torus-minesweeper/TorusMinesweeper')),
  },
]
