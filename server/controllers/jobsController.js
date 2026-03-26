const Job = require('../models/Job');

exports.createJob = async (req, res) => {
  try {
    const { title, description, budget, skills } = req.body;
    const client = req.user.userId;

    if (req.user.role !== 'client') return res.status(403).json({ message: 'Only clients can post jobs' });

    const job = new Job({ title, description, budget, skills, client });
    await job.save();

    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'open' }).populate('client', 'username');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('client', 'username');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
