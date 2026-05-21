"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Car } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="location" className="py-24 bg-dark-900 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-primary-500/20 text-primary-500 px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-primary-500/30">
            Find Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Our <span className="gradient-text">Location</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Conveniently located in the heart of Riyadh, As Sulimaniyah district.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden orange-glow h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.7434!2d46.6885!3d24.6908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQxJzI3LjAiTiA0NsKwNDEnMTguNiJF!5e0!3m2!1sen!2ssa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center gap-8"
          >
            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <MapPin className="text-primary-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">Address</h3>
              </div>
              <p className="text-gray-400 ml-16">
                5229 Prince Abdulaziz Ibn Musaid Ibn Jalawi St,
                <br />
                As Sulimaniyah, 7304, Riyadh 12243,
                <br />
                Saudi Arabia
              </p>
            </div>

            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <Clock className="text-primary-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">Operating Hours</h3>
              </div>
              <div className="ml-16 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Saturday - Thursday</span>
                  <span className="text-white font-semibold">6:00 AM - 12:00 AM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Friday</span>
                  <span className="text-white font-semibold">2:00 PM - 12:00 AM</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <Car className="text-primary-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">Parking</h3>
              </div>
              <p className="text-gray-400 ml-16">
                Free parking available on-site for all members.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
