import './index.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import MainPage from './pages/MainPage'
import WebProductionPage from './pages/WebProductionPage'
import DocumentRequestPage from './pages/DocumentRequestPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import NewsPage from './pages/NewsPage'
import NewsDetailPage from './pages/NewsDetailPage'
import WorksPage from './pages/WorksPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/services/web-production" element={<WebProductionPage />} />
        <Route path="/document-request" element={<DocumentRequestPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:slug" element={<NewsDetailPage />} />
        <Route path="/works" element={<WorksPage />} />
      </Routes>
    </BrowserRouter>
  )
}
