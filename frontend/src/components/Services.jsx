import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Globe, Smartphone, Search, Megaphone, BarChart, Brain, Code, Zap, Cloud } from 'lucide-react'

const iconMap = {
  Globe,
  Smartphone,
  Brain,
  Code,
  Zap,
  Cloud,
  Search,
  Megaphone,
  BarChart,
}


const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const [services, setServices] = useState([])

  useEffect(() => {
    fetch('http://localhost:8080/api/services')
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((item) => ({
          icon: iconMap[item.icon] || Globe,
          title: item.title,
          description: item.description,
          features: Array.isArray(item.features)
            ? item.features
            : (item.features ? JSON.parse(item.features) : []),
        }))
        setServices(mapped)
      })
      .catch((err) => console.error('Failed to load services:', err))
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="services" ref={ref} className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
            Comprehensive tech solutions to power your digital transformation
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="glow-border rounded-3xl transition-all duration-300 group overflow-visible bg-transparent"
              >
                <div className="glow-border-inner rounded-3xl bg-transparent !bg-transparent">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 text-lg">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-500 text-sm flex items-center gap-2">
                        <span className="text-purple-400">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
