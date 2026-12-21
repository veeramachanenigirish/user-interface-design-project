import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ExplorePage } from './pages/ExplorePage.jsx';
import { DestinationDetailPage } from './pages/DestinationDetailPage.jsx';
import { BucketListPage } from './pages/BucketListPage.jsx';
import { TripPlannerPage } from './pages/TripPlannerPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { DestinationCollectionPage } from './pages/DestinationCollectionPage.jsx';
import { CharDhamPage } from './pages/CharDhamPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/destinations/:id" element={<DestinationDetailPage />} />
              <Route path="/bucket-list" element={<BucketListPage />} />
              <Route path="/spiritual-india" element={<DestinationCollectionPage section="spiritual-india" />} />
              <Route path="/mumbai" element={<DestinationCollectionPage section="mumbai" />} />
              <Route path="/char-dham" element={<CharDhamPage />} />
              <Route path="/international" element={<DestinationCollectionPage section="international-special" />} />
              <Route path="/trip-planner" element={<TripPlannerPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
