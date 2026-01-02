import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/nav';
import About from './pages/about';
import Mainpage from './pages/mainpage';
import Products from './pages/products';
import Pricingpage from './pages/pricingpage';
import Contactpage from './pages/contactpage';
import Demopage from './pages/demopage';

function App() {
  return (
    <Router>
      <div className="App">
        <Nav /> 

        <Routes>
          <Route path="/" element={<Mainpage />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/pricing" element={<Pricingpage />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/demo" element={<Demopage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;