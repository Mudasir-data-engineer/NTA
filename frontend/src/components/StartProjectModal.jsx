import { X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const sections = [
  { id: 'work', label: 'Work', gradient: 'from-pink-400 via-rose-400 to-orange-300' },
  { id: 'services', label: 'Services', gradient: 'from-lime-300 via-emerald-300 to-sky-300' },
  { id: 'about', label: 'About', gradient: 'from-purple-400 via-violet-400 to-indigo-300' },
  { id: 'contact', label: 'Contact', gradient: 'from-amber-300 via-orange-300 to-pink-400' },
]

const StartProjectModal = ({
  open,
  onClose,
  onNavigate,
  onSubmit,
  firstName,
  setFirstName,
  email,
  setEmail,
  message,
  setMessage,
  submitted
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-6xl max-h-[90vh] bg-[#050505]/95 border border-white/10 rounded-[30px] shadow-2xl shadow-black/60 flex flex-col lg:flex-row overflow-y-auto pointer-events-auto"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full border border-white/40 text-white transition-all hover:bg-white/10"
              onClick={onClose}
            >
              <X strokeWidth={2} />
            </button>

            <div className="p-8 lg:p-12 flex-1 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col gap-10">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">Explore</p>
              <h3 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold text-white">
                Navigate the experience
              </h3>

              <div className="space-y-6">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      onClose()
                      onNavigate(section.id)
                    }}
                    className="group relative block text-left text-4xl sm:text-5xl font-black uppercase tracking-tight text-white/70 hover:tracking-[0.08em]"
                  >
                    <span
                      className={`relative inline-block group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${section.gradient}`}
                    >
                      {section.label}
                    </span>
                    <span
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 blur-2xl bg-gradient-to-r ${section.gradient}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 lg:p-12 flex-1">
              {!submitted ? (
                <>
                  <h3 className="text-4xl font-['Playfair_Display'] font-bold mb-4 text-white">
                    <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 text-transparent bg-clip-text">
                      Let’s get started
                    </span>
                  </h3>

                  <p className="text-gray-400 text-base mb-8">
                    Share a few details and we’ll craft a roadmap tailored to your goals.
                  </p>

                  <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white"
                      required
                    />

                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white"
                      required
                    />

                    <textarea
                      placeholder="What’s your vision for this project?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white h-32"
                      required
                    />

                    <button
                      type="submit"
                      className="mt-2 flex items-center justify-center gap-2 bg-white text-black font-semibold rounded-full px-6 py-3 hover:bg-gray-100"
                    >
                      Submit
                      <ArrowRight size={18} />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <h3 className="text-3xl font-bold text-white mb-4">Thank you!</h3>
                  <p className="text-gray-400">
                    We received your message. We’ll get back to you soon.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default StartProjectModal
