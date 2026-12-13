import { Agentation } from 'agentation'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    <main className="min-h-screen bg-ink font-sans text-cream">
      <HeroSection />
      {import.meta.env.DEV && <Agentation />}
    </main>
  )
}
