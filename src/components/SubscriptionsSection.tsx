"use client";

import { motion } from "framer-motion";
import { subscriptionPlans } from "@/data/exercises";
import { Check, Star } from "lucide-react";

export default function SubscriptionsSection() {
  return (
    <section id="subscriptions" className="py-24 bg-dark-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-primary-500/20 text-primary-500 px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-primary-500/30">
            Membership Plans
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Choose Your <span className="gradient-text">Plan</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Flexible membership options to match your fitness goals. 
            All plans include access to our state-of-the-art facility.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {subscriptionPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "bg-gradient-to-b from-primary-500/20 to-dark-900 border-2 border-primary-500 orange-glow"
                  : "glass hover:border-primary-500/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Star size={14} fill="white" /> Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <span className="text-gray-500 text-sm">{plan.nameAr}</span>
                <div className="mt-4">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm ml-2">{plan.currency}/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      plan.popular ? "bg-primary-500" : "bg-primary-500/20"
                    }`}>
                      <Check size={12} className="text-white" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary-500 hover:bg-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30"
                    : "bg-dark-600 hover:bg-primary-500 text-white"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
