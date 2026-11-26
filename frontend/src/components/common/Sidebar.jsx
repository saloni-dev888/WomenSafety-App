import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiShieldFlashFill } from 'react-icons/ri'
import { FiShield, FiUser, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

export default function Sidebar({ onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-64 h-full flex flex-col"
      style={{ background: 'rgba(3,7,18,0.97)', borderRight: '1px solid rgba(236,72,153,0.14)' }}
    >
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-pink-400/10">
        <div className="w-9 h-9 rounded-xl bg-pink-400/15 flex items-center justify-center">
          <RiShieldFlashFill className="text-pink-400 text-xl" />
        </div>
        <div>
          <div className="text-lg font-black text-pink-300">NariRaksha AI</div>
          <div className="text-xs text-slate-500">Women Safety Platform</div>
        </div>
      </div>

      <div className="px-4 py-3 border-b border-pink-400/10">
        <div className="rounded-xl p-3 bg-pink-400/5 border border-pink-400/10">
          <div className="text-white font-semibold text-sm truncate">{user?.name}</div>
          <div className="text-slate-500 text-xs capitalize">{user?.role?.replace('_', ' ')}</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4">
        <p className="text-xs text-slate-600 font-semibold uppercase tracking-widest px-3 mb-2">Safety</p>
        <NavLink
          to="/citizen/women-safety"
          onClick={onClose}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <FiShield className="text-base" />
          Women Safety
        </NavLink>
      </nav>

      <div className="px-3 py-4 space-y-1 border-t border-pink-400/10">
        <NavLink
          to="/profile"
          onClick={onClose}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <FiUser className="text-base" /> Profile
        </NavLink>
        <button onClick={handleLogout} className="sidebar-link w-full text-left hover:!text-red-400">
          <FiLogOut className="text-base" /> Logout
        </button>
      </div>
    </motion.aside>
  )
}
