import { useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Works from '../components/Works'
import Closing from '../components/Closing'

export default function Home() {
  useEffect(() => {
    document.title = "Palak Yadav — Transportation Design Portfolio '26"
  }, [])
  return (
    <main>
      <Hero />
      <About />
      <Works />
      <Closing />
    </main>
  )
}
