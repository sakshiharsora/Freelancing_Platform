import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, DollarSign, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get('/api/jobs');
        setJobs(data);
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-extrabold mb-4">Find Your Next <span className="gradient-text">Dream Project</span></h1>
        <p className="text-text-muted text-xl max-w-2xl mx-auto">
          The world's premium marketplace for high-end freelance opportunities. Bidding, transparency, and secure payments.
        </p>
      </motion.div>

      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto mb-16 glass-card p-4 flex items-center gap-4">
        <Search className="text-text-muted w-6 h-6 ml-2" />
        <input 
          type="text" 
          placeholder="Search for services, skills, or projects..." 
          className="bg-transparent border-none outline-none text-white w-full text-lg px-2"
        />
        <button className="btn-primary">Search</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <p className="text-center col-span-full">Loading premium jobs...</p>
        ) : jobs.length > 0 ? jobs.map((job) => (
          <motion.div 
            key={job._id}
            whileHover={{ y: -10 }}
            className="glass-card"
          >
            <h3 className="text-xl font-bold mb-2">{job.title}</h3>
            <p className="text-text-muted mb-6 line-clamp-2">{job.description}</p>
            <div className="flex justify-between items-center text-sm mb-4">
              <span className="flex items-center gap-1"><DollarSign w={16} h={16} /> Budget: ${job.budget}</span>
              <span className="flex items-center gap-1"><User w={16} h={16} /> By: {job.client?.username}</span>
            </div>
            <Link to={`/project/${job._id}`} className="btn-primary w-full text-center block no-underline">View Details & Bid</Link>
          </motion.div>
        )) : (
          <p className="text-center col-span-full">No active projects at the moment.</p>
        )}
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .gap-8 { gap: 2rem; }
        .mb-16 { margin-bottom: 4rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .text-5xl { font-size: 3rem; line-height: 1; }
        .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
        .text-center { text-align: center; }
        .relative { position: relative; }
        .w-full { width: 100%; }
        .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
        .ml-2 { margin-left: 0.5rem; }
        .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
        .block { display: block; }
        .line-clamp-2 { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
      `}} />
    </div>
  );
};

export default Home;
