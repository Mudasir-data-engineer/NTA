import { useEffect, useRef } from 'react'

const Starfield = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const numStars = 500
    let stars = []
    let animationFrameId

    const createStar = (width, height) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random(),
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      vx: Math.random() * 0.5 + 0.2,
    })

    const initStars = () => {
      const { innerWidth: width, innerHeight: height } = window
      canvas.width = width
      canvas.height = height

      stars = Array.from({ length: numStars }, () => createStar(width, height))
    }

    const handleResize = () => {
      initStars()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        star.x += star.vx
        if (star.x > canvas.width) {
          star.x = 0
          star.y = Math.random() * canvas.height
        }

        star.opacity += star.twinkleSpeed
        if (star.opacity > 1) {
          star.opacity = 0
        }

        const twinkle = Math.abs(Math.sin(star.opacity * Math.PI))
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle * 0.8})`
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    initStars()
    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return (
    <>
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: '#0a0a0a',
          zIndex: -1,
          width: '100%',
          height: '100%',
        }}
      />
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{ 
          background: 'transparent',
          zIndex: 0,
          width: '100vw',
          height: '100vh',
          left: 0,
          top: 0,
        }}
      />
    </>
  )
}

export default Starfield
