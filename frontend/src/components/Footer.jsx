import { useState } from 'react'
import { ArrowRight, Contact } from 'lucide-react'

const Footer = () => {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [emailValid, setEmailValid] = useState(true)
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const offices = [
    {
      contact: '0650986994',
      city: 'Paris, France',
      address: ['56 rue Pajol', '75018 Paris', 'France'],
    },
  ]

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)
    const isValid = validateEmail(email)
    setEmailValid(isValid)

    if (firstName.trim() && isValid) {
      try {
        await fetch('http://localhost:8080/api/contact/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName,
            email,
            message: '', // footer form has no message field
            source: 'footer_form',
          }),
        })
        setSubmitted(true)
      } catch (err) {
        console.error('Failed to submit footer message:', err)
      }
    }
  }

  return (
    <footer className="relative bg-[#00263a]/95 border-t border-white/5 py-8 mt-10 overflow-hidden">
      <div className="w-full px-6 md:px-10 lg:px-16 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="lg:max-w-sm w-full text-left">
          <p className="text-3xl md:text-4xl font-semibold text-white font-['Playfair_Display'] whitespace-nowrap">
            Transforming Ideas Into Impact.
          </p>
          <p className="text-xs tracking-[0.2em] text-white/40 mt-6 uppercase">
            Copyright © {new Date().getFullYear()} Nova Tech. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 text-white/80 text-sm tracking-wide">
          {offices.map((office) => (
            <div key={office.city}>
              <p className="text-white/90 font-bold text-sm uppercase mb-2">{office.city}</p>
              {office.address.map((line) => (
                <p key={line} className="text-white/60">
                  {line}
                </p>
              ))}
              <p className="text-white/60">Contact: {office.contact}</p>
            </div>
          ))}
        </div>

        <div className="w-full lg:max-w-md">
          {submitted ? (
            <div className="bg-white/5 rounded-2xl px-5 py-4 border border-white/10 shadow-lg shadow-black/40 flex items-center gap-3">
              <p className="text-lg font-semibold italic text-white">Sweet. See you in the inbox!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
              <div className="w-full sm:w-1/2 bg-black/40 border border-white/10 rounded-2xl px-4 py-3">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 block mb-1">
                  First Name
                </label>
                <input
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value)
                    setSubmitted(false)
                  }}
                  className="w-full bg-transparent text-white text-base placeholder:text-white/40 focus:outline-none"
                  placeholder="Your name"
                />
              </div>

              <div className="w-full sm:w-1/2 bg-black/40 border border-white/10 rounded-2xl px-4 py-3 relative">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (touched) {
                      setEmailValid(e.target.value === '' || validateEmail(e.target.value))
                    }
                    setSubmitted(false)
                  }}
                  onBlur={() => setTouched(true)}
                  className="w-full bg-transparent text-white text-base placeholder:text-white/40 focus:outline-none"
                  placeholder="you@example.com"
                />
                {!emailValid && touched && (
                  <p className="text-red-400 text-xs mt-1 whitespace-nowrap">Please enter a valid email address.</p>
                )}
              </div>

              <button
                type="submit"
                className="w-12 h-12 rounded-full border border-white/60 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                aria-label="Submit"
              >
                <ArrowRight className="text-white" size={20} />
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
