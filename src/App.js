import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Noticias from "./pages/Noticias";
import Melhores from "./pages/Melhores";
import Estreias from "./pages/Estreias";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/melhores" element={<Melhores />} />
            <Route path="/estreias" element={<Estreias />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
