import PortfolioHeader from './components/PortfolioHeader';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import PortfolioFooter from './components/PortfolioFooter';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <PortfolioHeader />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <PortfolioFooter />
    </div>
  );
}

export default App;
