import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminPage from './pages/AdminPage';
import AdminEditorPage from './pages/AdminEditorPage';
import ParcourUserPage from './pages/ParcourUserPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/edit/:id" element={<AdminEditorPage />} />
        <Route path="/p/:id" element={<ParcourUserPage />} />
      </Routes>
    </BrowserRouter>
  );
}
