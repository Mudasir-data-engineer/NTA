import { useState, useEffect } from 'react'
import StartProjectModal from './StartProjectModal'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const sectionOrder = ['home', 'services', 'work', 'about', 'contact']

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showModal, setShowModal] = useState(false)

  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [emailValid, setEmailValid] = useState(true)
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const scrollPosition = window.scrollY + window.innerHeight / 3

      let currentSection = 'home'
      sectionOrder.forEach((id) => {
        const el = document.getElementById(id)
        if (el && scrollPosition >= el.offsetTop) currentSection = id
      })

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top: y, behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)

    const isValid = validateEmail(email)
    setEmailValid(isValid)

    if (firstName.trim() && isValid && message.trim()) {
      try {
        await fetch('http://localhost:8080/api/contact/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName,
            email,
            message,
            source: 'header_modal',
          }),
        })

        setSubmitted(true)
        setFirstName('')
        setEmail('')
        setMessage('')
        setTouched(false)
      } catch (err) {
        console.error('Failed to submit header message:', err)
      }
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#00263a]/95 backdrop-blur-md shadow-sm border-b border-gray-800/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6 h-auto md:h-20">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection('home')}
              className="order-1"
            >
              <img src="/nova_tech.svg" className="h-12 md:h-14" />
            </motion.button>

            <div className="order-3 md:order-2 flex gap-3 md:gap-6 overflow-x-auto">
              {sectionOrder.map((id) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-full transition-all ${
                    activeSection === id ? 'bg-white text-black shadow-lg' : 'text-gray-300'
                  }`}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setShowModal(true)
                setSubmitted(false) // Reset modal on open
              }}
              className="order-2 md:order-3 px-4 py-2 bg-white text-black rounded-lg flex items-center gap-2"
            >
              Start Project
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <StartProjectModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onNavigate={scrollToSection}
        onSubmit={handleSubmit}
        firstName={firstName}
        setFirstName={setFirstName}
        email={email}
        setEmail={setEmail}
        message={message}
        setMessage={setMessage}
        submitted={submitted}
      />
    </>
  )
}

export default Navbar
