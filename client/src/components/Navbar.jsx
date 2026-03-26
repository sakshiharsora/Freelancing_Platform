import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, LogOut, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="glass-navbar">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="flex items-center gap-2">
          <motion.div whileHover={{ rotate: 15 }}>
            <Briefcase className="text-primary w-8 h-8" />
          </motion.div>
          <span className="text-2xl font-bold gradient-text">FreeLancer</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link to="/" className="hover:text-primary transition-colors">Jobs</Link>
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-1 hover:text-primary transition-colors">
                <User w={18} h={18} /> Profile
              </Link>
              <button onClick={() => { logout(); navigate('/login'); }} className="flex items-center gap-1 text-red-400 hover:text-red-500 transition-colors">
                <LogOut w={18} h={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
              <Link to="/register" className="btn-primary no-underline">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
