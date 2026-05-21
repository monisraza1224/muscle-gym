import Logo from "./Logo";
import { MapPin, Phone, Mail, Globe, Link2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={48} />
              <span className="text-xl font-bold text-white">
                MUSCLE <span className="text-primary-500">GYM</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your ultimate fitness destination in Riyadh. Professional equipment, 
              expert trainers, and a community that pushes you to be your best.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all">
                <Link2 size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Exercises", "Subscriptions", "Location", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4">Opening Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between text-gray-400">
                <span>Saturday - Thursday</span>
                <span className="text-white">6:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Friday</span>
                <span className="text-white">2:00 PM - 12:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-primary-500 mt-0.5 shrink-0" />
                <span>5229 Prince Abdulaziz Ibn Musaid Ibn Jalawi St, As Sulimaniyah, Riyadh 12243</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-primary-500 shrink-0" />
                <span>+966 XX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-primary-500 shrink-0" />
                <span>info@musclegym.sa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} MUSCLE GYM. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Riyadh, Saudi Arabia
          </p>
        </div>
      </div>
    </footer>
  );
}
