import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import SlotsPage from './pages/SlotsPage.jsx';
import AppointmentsPage from './pages/AppointmentsPage.jsx';
import AppointmentDetailPage from './pages/AppointmentDetailPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/slots" replace />} />
          <Route path="/slots" element={<SlotsPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/appointments/:id" element={<AppointmentDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
