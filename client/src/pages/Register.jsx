import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('freelancer');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/auth/register', { username, email, password, role });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-80">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Join the Elite</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-text-muted">Username</label>
            <input 
              type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
              className="glass-input" placeholder="johndoe"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-text-muted">Email Address</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="glass-input" placeholder="you@example.com"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-text-muted">Password</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="glass-input" placeholder="••••••••"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-text-muted">I want to...</label>
            <div className="flex gap-2">
              <button 
                type="button" onClick={() => setRole('freelancer')}
                className={`flex-1 p-2 rounded-md ${role === 'freelancer' ? 'bg-primary' : 'bg-glass'}`}
              >
                Work
              </button>
              <button 
                type="button" onClick={() => setRole('client')}
                className={`flex-1 p-2 rounded-md ${role === 'client' ? 'bg-primary' : 'bg-glass'}`}
              >
                Hire
              </button>
            </div>
          </div>
          <button type="submit" className="btn-primary mt-4">Join Now</button>
        </form>
        <p className="mt-6 text-center text-text-muted">
          Already a member? <Link to="/login" className="text-primary hover:underline">Login here</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
