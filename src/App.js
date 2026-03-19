import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/header.js';
import Home from './components/Home.js';
import AboutUs from './components/AbourUS.js';
import FAQ from './components/FAQ.js';
import ApplyPartner from './components/ApplyPartner.js';
import OurService from './components/OurService.js';
import Contact from './components/Contact.js';
import ProgressNav from './components/ProgressNav.js';
import Footer from './components/Footer.js';
import SeoHead from './components/SeoHead.js';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <SeoHead />
      <div className="App">
        <header className="App-header">
          <Header />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/om-oss" element={<AboutUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/ansok" element={<ApplyPartner />} />
            <Route path="/var-tjanst" element={<OurService />} />
            <Route path="/kontakt" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <ProgressNav />
      </div>
    </Router>
  );
}

export default App;
