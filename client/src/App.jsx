import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import ReservationPage from './pages/ReservationPage.jsx';
import PageLoader from './components/PageLoader.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? <PageLoader onDone={() => setLoading(false)} /> : null}
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/reservation" element={<ReservationPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
