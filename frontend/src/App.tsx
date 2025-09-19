import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import OurWork from "./pages/OurWork";
import Contact from "./pages/Contact";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import ChatbotWidget from "./components/ChatbotWidget"; // ✅ Import chatbot

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/ourwork" element={<OurWork />} />
          </Routes>
        </main>
        <Footer />

        {/* ✅ Chatbot Widget is globally available */}
        <ChatbotWidget />
      </div>
    </Router>
  );
}

export default App;
