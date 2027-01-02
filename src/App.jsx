import About from './components/About'
import Experience from './components/Experience'
import FloatingMenu from './components/FloatingMenu'
import Hero from './components/Hero'
import ThemeToggle from './components/ThemeToggle'
import { aboutStory, projectStats, workHistory } from './data/seed'

export default function App() {
  return (
    <>
      <ThemeToggle />
      <main>
        <Hero stats={projectStats} />
        <About paragraphs={aboutStory} />
        <Experience items={workHistory} />
      </main>
      <FloatingMenu />
    </>
  )
}
