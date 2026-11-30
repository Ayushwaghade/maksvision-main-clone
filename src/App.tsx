import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { Preloader } from './components/Preloader';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import OurWork from './pages/OurWork';
import Contact from './pages/Contact';
import Activities from './pages/Activities';
import NotFound from './pages/NotFound';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

function App() {
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      {loading && (
        <Preloader
          onStartReveal={() => setIsLoaded(true)}
          onComplete={() => setLoading(false)}
        />
      )}
      
      <div className="min-h-screen bg-[#050507] text-white flex flex-col font-sans selection:bg-[#A855F7]/30 selection:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home isLoaded={isLoaded || !loading} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ourwork" element={<OurWork />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/campus" element={<Activities />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
