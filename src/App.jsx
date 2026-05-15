import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './navbar/navbar.jsx'
import MidContents from './midcontents/midcontents.jsx'
import Contact from './contactpage/contact.jsx'
import About from './aboutpage/about.jsx'
import Portfolio from './portfoliopage/portfolio.jsx'
import Certifications from './certificationspage/certifications.jsx'
import Login from './loginpage/login.jsx'

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

const App = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  // Check if user was previously logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('portfolio_user')
    if (savedUser) {
      setUser(savedUser)
    }
  }, [])

  const handleLogin = (name) => {
    setUser(name)
    navigate('/')
  }

  const handleLogout = () => {
    localStorage.removeItem('portfolio_user')
    setUser(null)
  }

  // If not logged in, show login page
  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div>
      <Navbar userName={user} onLogout={handleLogout} />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={
            <PageWrapper>
              <MidContents />
            </PageWrapper>
          } />
          <Route path="/about" element={
            <PageWrapper>
              <About />
            </PageWrapper>
          } />
          <Route path="/portfolio" element={
            <PageWrapper>
              <Portfolio />
            </PageWrapper>
          } />
          <Route path="/certifications" element={
            <PageWrapper>
              <Certifications />
            </PageWrapper>
          } />
          <Route path="/contact" element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
