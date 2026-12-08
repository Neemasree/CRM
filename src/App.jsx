import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Counter from './pages/Counter.jsx';
import About from './pages/About.jsx';
import CRM from './pages/CRM.jsx';
export default function App() {
  return <BrowserRouter>
    <header><strong>Simple CRM</strong><nav>
      <NavLink to="/" end>Counter</NavLink>
      <NavLink to="/about">About Me</NavLink>
      <NavLink to="/crm">CRM</NavLink>
    </nav></header>
    <main><Routes>
      <Route path="/" element={<Counter />} />
      <Route path="/about" element={<About />} />
      <Route path="/crm" element={<CRM />} />
    </Routes></main>
  </BrowserRouter>;
}
