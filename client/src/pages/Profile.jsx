import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Briefcase, Plus, CheckCircle } from 'lucide-react';

const Profile = () => {
  const { user, token } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', budget: '', skills: '' });

  useEffect(() => {
    // In a full app, fetch detailed session or profile here
    if (user) {
      setProfileData(user);
    }
  }, [user]);

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/jobs', newJob, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Job posted successfully!');
      setShowJobModal(false);
    } catch (err) {
      alert('Failed to post job');
    }
  };

  if (!user) return <div className="p-20 text-center">Login to see your dashboard.</div>;

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex items-center gap-8 mb-16">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-3xl font-bold">
          {user.username?.[0].toUpperCase()}
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-1">{user.username} <CheckCircle className="inline text-accent w-6 h-6 ml-2" /></h1>
          <p className="text-text-muted capitalize">{user.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><User w={20} h={20}/> About Me</h3>
          <p className="text-text-muted mb-6">World-class {user.role} looking for premium opportunities.</p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm text-text-muted"><Mail w={16} h={16}/> {user.email}</div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {user.role === 'client' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center bg-glass p-6 rounded-xl border border-glass-border">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Manage Projects</h3>
                  <p className="text-text-muted text-sm">Create and monitor your active project listings.</p>
                </div>
                <button onClick={() => setShowJobModal(true)} className="btn-primary flex items-center gap-2">
                  <Plus w={18} h={18} /> Post a Job
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showJobModal && (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm z-100 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="glass-card w-full max-w-xl">
             <h2 className="text-2xl font-bold mb-6">Post New Project</h2>
             <form onSubmit={handleCreateJob} className="flex flex-col gap-4">
                <input 
                  type="text" required value={newJob.title} onChange={e => setNewJob({...newJob, title:e.target.value})}
                  className="glass-input" placeholder="Project Title"
                />
                <textarea 
                  required value={newJob.description} onChange={e => setNewJob({...newJob, description:e.target.value})}
                  className="glass-input min-h-120" placeholder="Detailed description..."
                />
                <div className="flex gap-4">
                  <input 
                    type="number" required value={newJob.budget} onChange={e => setNewJob({...newJob, budget:e.target.value})}
                    className="glass-input flex-1" placeholder="Budget ($)"
                  />
                  <input 
                    type="text" required value={newJob.skills} onChange={e => setNewJob({...newJob, skills:e.target.value})}
                    className="glass-input flex-1" placeholder="Skills (comma separated)"
                  />
                </div>
                <div className="flex gap-4 mt-4">
                  <button type="button" onClick={() => setShowJobModal(false)} className="flex-1 p-3 rounded-lg bg-glass">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Launch Project</button>
                </div>
             </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Profile;
