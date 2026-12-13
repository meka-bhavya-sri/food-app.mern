
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './Landing';
import Home from './Home';
import Veg from './Veg';
import Nonveg from './Nonveg';
import Aboutus from './Aboutus';
import FullMenu from './FullMenu';
import Cart from './Cart';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="foodora-app">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/full-menu" element={<FullMenu />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
