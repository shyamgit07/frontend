import { Link } from 'react-router';
import { Activity, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold">AI Scoliosis</span>
            </div>
            <p className="text-sm text-gray-400">
              Early detection of scoliosis using advanced AI technology.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/survey" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Screening
              </Link>
              <Link to="/upload" className="block text-sm text-gray-400 hover:text-white transition-colors">
                AI Detection
              </Link>
              <Link to="/reports" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Reports
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4">Resources</h4>
            <div className="space-y-2">
              <Link to="/contact" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4" />
                <span>info@aiscoliosis.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 AI Scoliosis Detection. All rights reserved.</p>
          <p className="mt-2 text-xs">
            This is a demonstration product. Always consult with healthcare professionals.
          </p>
        </div>
      </div>
    </footer>
  );
}
