const Bid = require('../models/Bid');
const Job = require('../models/Job');

exports.placeBid = async (req, res) => {
  try {
    const { amount, proposal, eta } = req.body;
    const { jobId } = req.params;
    const freelancer = req.user.userId;

    if (req.user.role !== 'freelancer') return res.status(403).json({ message: 'Only freelancers can bid' });

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const existingBid = await Bid.findOne({ job: jobId, freelancer });
    if (existingBid) return res.status(400).json({ message: 'You have already bid on this job' });

    const bid = new Bid({ job: jobId, freelancer, amount, proposal, eta });
    await bid.save();

    res.status(201).json(bid);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getBidsByJob = async (req, res) => {
  try {
    const bids = await Bid.find({ job: req.params.jobId }).populate('freelancer', 'username');
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
