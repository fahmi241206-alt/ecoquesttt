import { useEffect, useState, useCallback } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'map' }
  | { name: 'game'; id: 'pdb' | 'cookie' | 'detective' }
  | { name: 'results' }
  | { name: 'progress' }

export function parseHash(hash: string): Route {
  const p = hash.replace(/^#\/?/, '').split(/[\/-]/).filter(Boolean)
  if (p[0] === 'map') return { name: 'map' }
  if (p[0] === 'results') return { name: 'results' }
  if (p[0] === 'progress') return { name: 'progress' }
  if (p[0] === 'game' && (p[1] === 'pdb' || p[1] === 'cookie' || p[1] === 'detective')) return { name: 'game', id: p[1] }
  return { name: 'home' }
}

export function toHash(r: Route): string {
  switch (r.name) {
    case 'home': return '#home'
    case 'game': return `#game-${r.id}`
    default: return `#${r.name}`
  }
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => { setRoute(parseHash(window.location.hash)); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((r: Route) => { window.location.hash = toHash(r) }, [])
  return { route, go }
}
