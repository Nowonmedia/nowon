import React from 'react'
import { Routes, Route } from 'react-router'

import HomePage from './pages/Homepage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import ServicesPage from './pages/ServicesPage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import BlogPage from './pages/BlogPage.tsx'

const App: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/about-us' element={<AboutPage />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/contact-us' element={<ContactPage />} />
        <Route path='/blog' element={<BlogPage />} />
      </Routes>
    </div>
  )
}

export default App