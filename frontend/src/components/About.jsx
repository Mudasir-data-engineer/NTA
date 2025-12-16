import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Target, Users, Award, TrendingUp, Code, Rocket } from 'lucide-react'

// ICON MAP FIXED (matches DB EXACTLY)
const iconMap = {
  users: Users,
  code: Code,
  award: Award,
  trending_up: TrendingUp,
  target: Target,
  rocket: Rocket,
}

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const [stats, setStats] = useState([])
  const [values, setValues] = useState([])
  const [story, setStory] = useState([])
  const [mission, setMission] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/about")
        const data = await res.json()

        setStats(
          (data.stats || []).map((item) => ({
            icon: iconMap[item.icon_key] || null,
            value: item.value || "",
            label: item.label || "",
          }))
        )

        setValues(
          (data.values || []).map((item) => ({
            icon: iconMap[item.icon_key] || null,
            title: item.title || "",
            description: item.description || "",
          }))
        )

        setStory(
          (data.content || []).filter((c) => c.section_type === "story" && c.paragraph)
        )
        setMission(
          (data.content || []).filter((c) => c.section_type === "mission" && c.paragraph)
        )
      } catch (e) {
        console.error("Fetch Error:", e)
      }
    }

    fetchData()
  }, [])

  return (
    <section id="about" ref={ref} className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="gradient-text">About Us</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
            Transforming businesses through innovative technology solutions
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-white mb-4">
                  {Icon ? <Icon size={32} /> : <div className="w-8 h-8 bg-gray-600 rounded-full" />}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 font-medium text-sm md:text-base">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Story + Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          {/* STORY */}
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Story</h3>
            {story.length > 0 ? (
              story.map((s) => (
                <p key={s.id} className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
                  {s.paragraph}
                </p>
              ))
            ) : (
              <p className="text-gray-400">No story content available.</p>
            )}
          </div>

          {/* MISSION */}
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Mission</h3>
            {mission.length > 0 ? (
              mission.map((m) => (
                <p key={m.id} className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
                  {m.paragraph}
                </p>
              ))
            ) : (
              <p className="text-gray-400">No mission content available.</p>
            )}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values
              .filter((value) => value.icon) // only keep entries with icons
              .map((value, index) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                    className="glow-border rounded-lg transition-all duration-300 group"
                  >
                    <div className="glow-border-inner p-8 rounded-lg border border-gray-800/50 group-hover:border-gray-700">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all">
                        <Icon className="text-white" size={28} />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-4">{value.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{value.description}</p>
                    </div>
                  </motion.div>
                )
              })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how NOVATECH can help you achieve your technology goals.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const contactSection = document.getElementById('contact')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="px-8 py-4 bg-white text-[#0a0a0a] text-lg font-medium rounded-lg hover:bg-gray-100 transition-all"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default About
