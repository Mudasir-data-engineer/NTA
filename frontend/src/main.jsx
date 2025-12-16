import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Starfield from './components/Starfield.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="min-h-screen bg-[#0a0a0a] relative" style={{ background: '#00263a' }}>
      <Starfield />
      <div className="relative z-10">
        <App />
      </div>
    </div>
  </React.StrictMode>
)
