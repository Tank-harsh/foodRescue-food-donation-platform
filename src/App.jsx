import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import BrowseListings from './pages/BrowseListings.jsx'
import ListingDetail from './pages/ListingDetail.jsx'
import PostListing from './pages/PostListing.jsx'
import DonorDashboard from './pages/DonorDashboard.jsx'
import NgoDashboard from './pages/NgoDashboard.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import './App.css'

// Root component: Navbar on top, the page in the middle, Footer at the bottom.
// <Routes> shows only the page that matches the current URL.
function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/listings" element={<BrowseListings />} />
          <Route path="/listings/:id" element={<ListingDetail />} />
          <Route path="/post-listing" element={<PostListing />} />
          <Route path="/donor-dashboard" element={<DonorDashboard />} />
          <Route path="/ngo-dashboard" element={<NgoDashboard />} />
          <Route path="/admin-panel" element={<AdminPanel />} />

          {/* Any unknown URL goes back to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
