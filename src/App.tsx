import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Experience from './components/Experience';
import ProblemSolver from './components/ProblemSolver';
import Contact from './components/Contact';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="portfolio-layout">
      <button
        className="mobile-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-content">
        <Hero />
        <Stats />
        <Services />
        <Experience />
        <ProblemSolver />
        <Contact />
        <footer className="footer">
          © 2026 Idhayakumar Rajendran. All rights reserved.
        </footer>
      </main>

      <NavBar />
    </div>
  );
}

export default App;
