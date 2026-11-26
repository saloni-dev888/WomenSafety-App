import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiShield, FiMapPin, FiUsers, FiMic, FiClock, FiArrowRight } from 'react-icons/fi'
import { RiShieldFlashFill } from 'react-icons/ri'

const features = [
  { icon: <FiShield />, title: 'One-tap SOS', text: 'Create an emergency alert from your safety dashboard.' },
  { icon: <FiMapPin />, title: 'GPS location', text: 'Attach your available current location to an SOS alert.' },
  { icon: <FiUsers />, title: 'Trusted contacts', text: 'Save emergency contacts for SMS and email notifications.' },
  { icon: <FiMic />, title: 'Voice SOS', text: 'Use push-to-talk voice commands where browser support is available.' },
  { icon: <FiClock />, title: 'SOS history', text: 'Review previous alerts and their current status.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-pink-400/15 flex items-center justify-center">
            <RiShieldFlashFill className="text-pink-300 text-2xl" />
          </span>
          <span>
            <span className="block text-xl font-black text-pink-200">NariRaksha AI</span>
            <span className="block text-xs text-slate-500">Women Safety Platform</span>
          </span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-sm text-slate-300 hover:text-white">Login</Link>
          <Link to="/register" className="rounded-xl bg-pink-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-pink-300">Get started</Link>
        </nav>
      </header>

      <main>
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-400/5 px-4 py-2 text-xs font-semibold text-pink-200">
              <FiShield /> Personal safety and emergency assistance
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              Your safety.
              <span className="block text-pink-300">Your trusted circle.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-slate-400">
              Keep emergency contacts ready, trigger an SOS alert, and share your available location when you need help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-pink-400 px-6 py-3.5 font-bold text-slate-950 hover:bg-pink-300">
                Create your account <FiArrowRight />
              </Link>
              <Link to="/login" className="rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-slate-200 hover:border-pink-300/50">
                Sign in
              </Link>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-500">
              NariRaksha AI is an assistance platform, not a replacement for local emergency services. In India, call 112 when immediate emergency assistance is required.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
            <div className="absolute -inset-8 rounded-full bg-pink-500/10 blur-3xl" />
            <div className="relative rounded-3xl border border-pink-300/15 bg-slate-900/80 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-700/70 pb-4">
                <div>
                  <p className="font-bold">Safety dashboard</p>
                  <p className="text-xs text-slate-500 mt-1">Quick access to essential tools</p>
                </div>
                <span className="rounded-lg bg-pink-400/10 p-3 text-pink-300"><RiShieldFlashFill size={22} /></span>
              </div>
              <div className="py-8 text-center">
                <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full border-8 border-red-400/10 bg-red-500/10">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-red-500 text-3xl font-black shadow-lg shadow-red-500/20">SOS</div>
                </div>
                <p className="mt-5 font-semibold">Emergency help at your fingertips</p>
                <p className="mt-2 text-sm text-slate-500">Set up your account and trusted contacts to get started.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-700 bg-slate-950/70 p-4">
                  <FiMapPin className="text-pink-300 mb-2" />
                  <p className="text-sm font-semibold">GPS location</p>
                  <p className="text-xs text-slate-500 mt-1">When permission is available</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-950/70 p-4">
                  <FiUsers className="text-pink-300 mb-2" />
                  <p className="text-sm font-semibold">Trusted contacts</p>
                  <p className="text-xs text-slate-500 mt-1">Your selected people</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-t border-slate-800/80 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-widest text-pink-300">Core capabilities</p>
              <h2 className="mt-3 text-3xl font-black">Safety tools in one place</h2>
              <p className="mt-3 text-slate-400">The extracted first version focuses on the existing Women Safety features from KavachAI.</p>
            </div>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <div className="text-pink-300 text-2xl">{feature.icon}</div>
                  <h3 className="mt-4 font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-800 px-6 py-7 text-center text-xs text-slate-500">
        NariRaksha AI · Women Safety and Emergency Assistance
      </footer>
    </div>
  )
}
