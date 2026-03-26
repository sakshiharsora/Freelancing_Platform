import React from 'react';
import { Briefcase, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-glass py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Briefcase className="text-primary w-6 h-6" />
            <span className="text-2xl font-bold gradient-text">FreeLancer</span>
          </div>
          <p className="text-text-muted text-sm">Empowering world-class talent to work on world-class projects.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold">For Clients</h4>
          <a href="#" className="footer-link">How to Hire</a>
          <a href="#" className="footer-link">Payment Protection</a>
          <a href="#" className="footer-link">Quality Control</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold">For Freelancers</h4>
          <a href="#" className="footer-link">How to Find Work</a>
          <a href="#" className="footer-link">Bidding Guide</a>
          <a href="#" className="footer-link">Premium Badges</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold">Connect</h4>
          <div className="flex gap-4">
            <Twitter className="footer-icon" />
            <Github className="footer-icon" />
            <Linkedin className="footer-icon" />
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-glass-border text-center text-text-muted text-xs">
        © 2026 FreeLancer. Building the future of remote work.
      </div>
    </footer>
  );
};

export default Footer;
