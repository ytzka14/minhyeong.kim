import type { ComponentType, LazyExoticComponent } from 'react'

export interface ToyProject {
  /** URL-safe id; an integrated project is served at `#/toy-projects/<slug>` */
  slug: string
  title: string
  description: string
  /** Link to the standalone GitHub repository */
  repo?: string
  /** Link to an external live demo, if any */
  demo?: string
  tags?: string[]
  /** The project itself, when it is integrated into this site. Loaded on demand. */
  component?: LazyExoticComponent<ComponentType>
}

/**
 * Shows the Toy Projects tab and its pages. Hidden for now to keep the torus
 * projects anonymous during paper review: the tab is gone, #/toy-projects URLs
 * fall back to the CV, and no toy code is included in the build.
 *
 * To bring the tab back:
 *   1. set this to true, and
 *   2. replace `[]` below with `allToyProjects` imported from './toyProjectList'.
 */
export const SHOW_TOY_PROJECTS = false

export const toyProjects: ToyProject[] = []

export const findToyProject = (slug: string) => toyProjects.find((p) => p.slug === slug)
