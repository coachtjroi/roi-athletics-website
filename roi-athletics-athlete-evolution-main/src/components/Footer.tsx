import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              ROI <span className="text-secondary">Athletics</span>
            </h3>
            <p className="text-primary-foreground/70 mb-6">
              Developing athletes physically, mentally, and spiritually through elite training, mentorship, and competition.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                <Twitter size={24} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-primary-foreground/70 hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">Programs</Link></li>
              <li><Link to="/coaches" className="text-primary-foreground/70 hover:text-secondary transition-colors">Coaches</Link></li>
              <li><Link to="/testimonials" className="text-primary-foreground/70 hover:text-secondary transition-colors">Testimonials</Link></li>
              <li><Link to="/signup" className="text-primary-foreground/70 hover:text-secondary transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Programs</h4>
            <ul className="space-y-3">
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">High School 7v7</Link></li>
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">Junior Program (10U-14U)</Link></li>
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">Girls Program</Link></li>
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">Position Training</Link></li>
              <li><Link to="/programs" className="text-primary-foreground/70 hover:text-secondary transition-colors">Speed & Agility</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail size={18} className="text-secondary" />
                <span>info@roiathletics.com</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone size={18} className="text-secondary" />
                <span>(402) 555-0123</span>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin size={18} className="text-secondary mt-1" />
                <span>Festersen Park & Kathy Lund Park<br />Omaha, NE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} ROI Athletics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
