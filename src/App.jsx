import Header from './components/Header'
import Hero from './components/Hero'
import Sidebar from './components/Sidebar'
import JobList from './components/JobList'
import Footer from './components/Footer'
import './styles/style.css'

function App() {
  return (
    <div>
      <Header />
      <Hero />

      <div className="main-container">
        <Sidebar />
        <JobList />
      </div>

      <Footer />
    </div>
  )
}

export default App