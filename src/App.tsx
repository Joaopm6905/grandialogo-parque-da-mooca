/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Plantas from './pages/Plantas';
import Diferenciais from './pages/Diferenciais';
import Contato from './pages/Contato';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plantas" element={<Plantas />} />
        <Route path="/diferenciais" element={<Diferenciais />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </Router>
  );
}
