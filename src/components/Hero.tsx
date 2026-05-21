"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown, Dumbbell, Users, Trophy } from "lucide-react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const stats = [
  { icon: Dumbbell, value: "50+", label: "Equipment Types" },
  { icon: Users, value: "1000+", label: "Active Members" },
  { icon: Trophy, value: "15+", label: "Expert Trainers" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <HeroScene />
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 via-dark-900/50 to-dark-900 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/90 via-transparent to-dark-900/90 z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-primary-500/20 text-primary-500 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-primary-500/30">
              Riyadh&apos;s Premier Fitness Destination
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            PUSH YOUR{" "}
            <span className="gradient-text">LIMITS</span>
            <br />
            BUILD YOUR{" "}
            <span className="gradient-text">BODY</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-300 mb-8 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore every muscle group in interactive 3D. Master the perfect form 
            with our comprehensive exercise library and world-class training programs.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a
              href="#exercises"
              className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 text-center"
            >
              Explore Exercises
            </a>
            <a
              href="#subscriptions"
              className="border-2 border-white/20 hover:border-primary-500 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:bg-primary-500/10 text-center"
            >
              Join Now
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="w-8 h-8 text-primary-500" />
      </motion.div>
    </section>
  );
}
