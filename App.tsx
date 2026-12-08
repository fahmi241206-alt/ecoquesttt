import { AnimatePresence, motion } from 'framer-motion'
import { useRoute } from './lib/route'
import type { Route } from './lib/route'
import Layout from './components/Layout'
import type { World } from './art/Scenery'
import Home from './pages/Home'
import MapPage from './pages/MapPage'
import PdbGame from './games/PdbGame'
import CookieGame from './games/CookieGame'
import DetectiveGame from './games/DetectiveGame'
import Results from './pages/Results'
import Progress from './pages/Progress'
import { pageMotion } from './components/ui'

function worldFor(r: Route): World {
  switch (r.name) {
    case 'home': return 'home'
    case 'map': return 'map'
    case 'results': return 'sunset'
    case 'progress': return 'map'
    case 'game': return r.id === 'pdb' ? 'valley' : r.id === 'cookie' ? 'village' : 'jungle'
  }
}

export default function App() {
  const { route, go } = useRoute()
  const key = route.name === 'game' ? `game-${route.id}` : route.name
  return (
    <Layout world={worldFor(route)} go={go}>
      <AnimatePresence mode="wait">
        <motion.div key={key} {...pageMotion}>
          {route.name === 'home' && <Home go={go} />}
          {route.name === 'map' && <MapPage go={go} />}
          {route.name === 'game' && route.id === 'pdb' && <PdbGame go={go} />}
          {route.name === 'game' && route.id === 'cookie' && <CookieGame go={go} />}
          {route.name === 'game' && route.id === 'detective' && <DetectiveGame go={go} />}
          {route.name === 'results' && <Results go={go} />}
          {route.name === 'progress' && <Progress go={go} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}
