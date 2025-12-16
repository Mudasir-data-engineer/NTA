import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

const Contact = () => {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [touched, setTouched] = useState(false)
  const [emailValid, setEmailValid] = useState(true)
  const [submitted, setSubmitted] = useState(false)
  const [pageContent, setPageContent] = useState({ heading: '', subheading: '' })

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  // Fetch content from backend
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/contact/content')
        const data = await res.json()
        setPageContent({ heading: data.heading, subheading: data.subheading })
      } catch (err) {
        console.error('Failed to fetch contact page content:', err)
      }
    }
    fetchContent()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched(true)
    const isValid = validateEmail(email)
    setEmailValid(isValid)

    if (firstName.trim() && isValid && message.trim()) {
      // Send user message to backend
      fetch('http://localhost:8080/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, email, message,source: "contact_page", source: "footer_form", source: "header_form"
}),
      })
        .then(res => res.json())
        .then(() => setSubmitted(true))
        .catch(err => console.error('Failed to submit message:', err))
    }
  }

  return (
    <section id="contact" className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight font-['Playfair_Display']">
            <span className="bg-gradient-to-r from-pink-300 via-amber-200 to-sky-300 bg-clip-text text-transparent">
              {pageContent.heading || "Let's Connect"}
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-2xl mx-auto">
            {pageContent.subheading || "Tell us about your project and we’ll get back within 24 hours."}
          </p>
        </div>

        {submitted ? (
          <div className="bg-white/5 rounded-3xl p-10 border border-white/10 shadow-lg shadow-black/40 text-center">
            <p className="text-2xl font-semibold italic text-white">
              Sweet. See you in the inbox!
            </p>
            <p className="text-gray-400 mt-4">We’ll reach out soon.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-black/30 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col gap-6 shadow-2xl shadow-black/40"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3">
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

              <div className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3">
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
                <p
                  className={`text-xs mt-1 h-4 transition-opacity ${
                    !emailValid && touched ? 'text-red-400 opacity-100' : 'opacity-0'
                  }`}
                >
                  Please enter a valid email address.
                </p>
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 block mb-1">
                Project Details
              </label>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  setSubmitted(false)
                }}
                className="w-full bg-transparent text-white text-base placeholder:text-white/40 focus:outline-none resize-none h-32"
                placeholder="Tell us about your project goals, timeline, and budget..."
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="w-14 h-14 rounded-full border border-white/60 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                aria-label="Submit"
              >
                <ArrowRight className="text-white" size={22} />
              </button>
              <p className="text-sm text-gray-400">
                By submitting, you agree to receive communications from Nova Tech.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

export default Contact
