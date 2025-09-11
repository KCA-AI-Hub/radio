import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import SafetyAnalysis from './pages/SafetyAnalysis'
import InspectionGuide from './pages/InspectionGuide'
import About from './pages/About'

function App() {
  console.log('App 컴포넌트가 렌더링되었습니다.')
  
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/safety-analysis" element={<SafetyAnalysis />} />
            <Route path="/inspection-guide" element={<InspectionGuide />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App



