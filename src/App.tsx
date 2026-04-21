import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Hakkimda from './components/Hakkimda'
import Deneyim from './components/Deneyim'
import Beceriler from './components/Beceriler'
import Projeler from './components/Projeler'
import Iletisim from './components/Iletisim'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Hakkimda />
        <Deneyim />
        <Beceriler />
        <Projeler />
        <Iletisim />
      </main>
    </div>
  )
}

export default App
