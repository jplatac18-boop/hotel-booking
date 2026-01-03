// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import App from './App'
import PublicLayout from './PublicLayout'
import PublicAnimatedLayout from './layouts/PublicAnimatedLayout'

import DashboardPage from './pages/DashboardPage'
import RoomsPage from './pages/RoomsPage'
import ReservationsPage from './pages/ReservationsPage'
import UsersPage from './pages/UsersPage'

import PublicHomePage from './pages/PublicHomePage'
import PublicRoomsPage from './pages/PublicRoomsPage'
import PublicProfilePage from './pages/PublicProfilePage'
import PublicCheckoutPage from './pages/PublicCheckoutPage'
import PublicRoomDetailPage from './pages/PublicRoomDetailPage'

import './index.css'
import Toast from './components/ui/Toast'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* públicas */}
          <Route element={<PublicLayout />}>
            <Route element={<PublicAnimatedLayout />}>
              <Route path="/" element={<PublicHomePage />} />
              <Route path="/rooms" element={<PublicRoomsPage />} />
              <Route path="/rooms/:id" element={<PublicRoomDetailPage />} />
              <Route path="/profile" element={<PublicProfilePage />} />
              <Route path="/checkout" element={<PublicCheckoutPage />} />
            </Route>
          </Route>

          {/* admin */}
          <Route path="/admin" element={<App />}>
            <Route index element={<DashboardPage />} />
            <Route path="reservations" element={<ReservationsPage />} />
            <Route path="rooms" element={<RoomsPage />} />
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Routes>

        <Toast />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)
