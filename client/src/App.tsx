import React from 'react'
import { Routes, Route } from 'react-router'

import HomePage from './pages/Homepage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import ServicesPage from './pages/ServicesPage.tsx'
import MediaPage from './pages/MediaPage.tsx'
import DigitalServicesPage from './pages/DigitalServicesPage.tsx'
import StudioPage from './pages/StudioPage.tsx'
import ExperientialPage from './pages/ExperientialPage.tsx'
import PortfolioPage from './pages/PortfolioPage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import BlogPage from './pages/BlogPage.tsx'
import BlogDetailPage from './pages/BlogDetailPage.tsx'

const App: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/about-us' element={<AboutPage />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/media' element={<MediaPage />} />
        <Route path='/360-digitals' element={<DigitalServicesPage />} />
        <Route path='/studio' element={<StudioPage />} />
        <Route path='/studios' element={<StudioPage />} />
        <Route path='/experiential' element={<ExperientialPage />} />
        <Route path='/portfolio' element={<PortfolioPage />} />
        <Route path='/our-projects' element={<PortfolioPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/contact-us' element={<ContactPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/blog/:slug' element={<BlogDetailPage />} />
      </Routes>
    </div>
  )
}

export default App