/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import InspoSpace from './pages/InspoSpace';
import NoorVault from './pages/NoorVault';
import IdeaVault from './pages/IdeaVault';
import Psychology from './pages/Psychology';
import Entertainment from './pages/Entertainment';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="inspo" element={<InspoSpace />} />
          <Route path="noor" element={<NoorVault />} />
          <Route path="vault" element={<IdeaVault />} />
          <Route path="psychology" element={<Psychology />} />
          <Route path="play" element={<Entertainment />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
