import React from 'react';
import './index.css'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Support from './pages/Support';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Simple Navbar
const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
      <Link to="/" className="font-black text-2xl text-navy tracking-tight">
        MtS <span className="text-coral">Toronto</span>
      </Link>
      <div className="hidden md:flex items-center gap-8 font-bold text-sm text-navy">
        <Link to="/about" className="hover:text-coral transition">About</Link>
        <Link to="/support" className="hover:text-coral transition">Support</Link>
        <Link to="/get-involved" className="hover:text-coral transition">Get Involved</Link>
        <Link to="/contact" className="hover:text-coral transition">Contact</Link>
        <a href="https://missiontoseafarers.ca/donate" target="_blank" rel="noreferrer" className="bg-coral text-white px-5 py-2.5 rounded-full hover:bg-coral-light transition shadow-warm">Donate</a>
      </div>
    </div>
  </nav>
);

// Simple Footer
const Footer = () => (
  <footer className="bg-navy-dark text-white py-12">
    <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="font-black text-2xl mb-2">MtS Toronto</h3>
        <p className="text-white/60 text-sm max-w-sm">Mission to Seafarers Toronto is the Toronto station of Mission to Seafarers Southern Ontario and part of Mission to Seafarers Canada.</p>
      </div>
      <div className="md:text-right text-white/60 text-sm space-y-2">
        <p>Location: Port of Toronto, Toronto, Ontario</p>
        <p>Local volunteer opportunities are coordinated locally.</p>
        <p>Donations and major gifts are managed through MtS Canada.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="font-nunito bg-warm-gray min-h-screen flex flex-col text-navy">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/support" element={<Support />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}