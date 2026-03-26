import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { DollarSign, Clock, User, Briefcase, FileText } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const [job, setJob] = useState(null);
  const [bids, setBids] = useState([]);
  const [bidAmount, setBidAmount] = useState('');
  const [proposal, setProposal] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const { data: jobData } = await axios.get(`/api/jobs/${id}`);
      const { data: bidsData } = await axios.get(`/api/jobs/${id}/bids`);
      setJob(jobData);
      setBids(bidsData);
    };
    fetchData();
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert('Login to place a bid');
    try {
      await axios.post(`/api/jobs/${id}/bids`, 
        { amount: bidAmount, proposal },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Bid placed successfully!');
      // Refresh bids
      const { data } = await axios.get(`/api/jobs/${id}/bids`);
      setBids(data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to place bid');
    }
  };

  if (!job) return <div className="p-10 text-center">Loading luxury project...</div>;

  return (
    <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
      <div className="flex-1">
        <motion.div initial={{ x: -20 }} animate={{ x: 0 }} className="glass-card mb-8">
          <h1 className="text-4xl font-bold mb-4 gradient-text">{job.title}</h1>
          <p className="text-text-muted mb-8 text-lg leading-relaxed">{job.description}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-glass p-4 rounded-lg flex items-center gap-3">
              <DollarSign className="text-accent" />
              <div>
                <p className="text-xs text-text-muted">Budget</p>
                <p className="font-bold">${job.budget}</p>
              </div>
            </div>
            <div className="bg-glass p-4 rounded-lg flex items-center gap-3">
              <User className="text-primary" />
              <div>
                <p className="text-xs text-text-muted">Client</p>
                <p className="font-bold">{job.client?.username}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <h2 className="text-2xl font-bold mb-6">Active Bids ({bids.length})</h2>
        <div className="flex flex-col gap-4">
          {bids.map(bid => (
            <div key={bid._id} className="glass-card flex justify-between items-start">
              <div>
                <p className="font-bold text-lg mb-1">{bid.freelancer?.username}</p>
                <p className="text-text-muted text-sm italic mb-2">"{bid.proposal}"</p>
              </div>
              <p className="text-accent font-bold">${bid.amount}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:w-96">
        {user?.role === 'freelancer' && (
          <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="glass-card sticky top-24">
            <h3 className="text-xl font-bold mb-4">Place a Bid</h3>
            <form onSubmit={handleBidSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm">Bid Amount ($)</label>
                <input 
                  type="number" required value={bidAmount} onChange={e => setBidAmount(e.target.value)}
                  className="glass-input" placeholder="e.g. 500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm">Proposal</label>
                <textarea 
                   required value={proposal} onChange={e => setProposal(e.target.value)}
                  className="glass-input min-h-120" placeholder="Tell the client why you're a fit..."
                />
              </div>
              <button className="btn-primary w-full mt-2">Submit Proposal</button>
            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
