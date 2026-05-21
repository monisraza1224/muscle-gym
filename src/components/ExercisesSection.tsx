"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MuscleBody from "./MuscleBody";
import { muscleGroups } from "@/data/exercises";
import { ChevronRight, Dumbbell, BarChart3, Clock, Info } from "lucide-react";

export default function ExercisesSection() {
  const [selectedMuscle, setSelectedMuscle] = useState<string | null>(null);

  const selectedGroup = muscleGroups.find((g) => g.id === selectedMuscle);

  const difficultyColor = (d: string) => {
    switch (d) {
      case "Beginner": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Intermediate": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Advanced": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <section id="exercises" className="py-24 bg-dark-900 relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-primary-500/20 text-primary-500 px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-primary-500/30">
            Interactive Exercise Library
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Explore <span className="gradient-text">Every Muscle</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Click on any muscle group on the body to discover targeted exercises, 
            proper form tips, and recommended sets & reps.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Muscle Body (Left) */}
          <motion.div
            className="lg:w-1/3 flex justify-center w-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <MuscleBody
              onMuscleSelect={setSelectedMuscle}
              selectedMuscle={selectedMuscle}
            />
          </motion.div>

          {/* Exercise List (Right) */}
          <div className="lg:w-2/3 w-full min-h-[500px]">
            <AnimatePresence mode="wait">
              {selectedGroup ? (
                <motion.div
                  key={selectedGroup.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Muscle group header */}
                  <div className="mb-8">
                    <h3 className="text-3xl font-black text-white mb-2">
                      {selectedGroup.name}{" "}
                      <span className="text-primary-500 text-lg font-medium">
                        {selectedGroup.nameAr}
                      </span>
                    </h3>
                    <p className="text-gray-400">{selectedGroup.description}</p>
                  </div>

                  {/* Exercise cards */}
                  <div className="space-y-4">
                    {selectedGroup.exercises.map((exercise, index) => (
                      <motion.div
                        key={exercise.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass rounded-2xl p-6 hover:border-primary-500/30 transition-all group"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-white group-hover:text-primary-500 transition-colors">
                              {exercise.name}
                            </h4>
                            <span className="text-sm text-gray-500">{exercise.nameAr}</span>
                          </div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColor(exercise.difficulty)}`}>
                            {exercise.difficulty}
                          </span>
                        </div>

                        <p className="text-gray-400 text-sm mb-4">{exercise.description}</p>

                        <div className="flex flex-wrap gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <BarChart3 size={14} className="text-primary-500" />
                            <span className="text-gray-300">{exercise.sets} sets</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Clock size={14} className="text-primary-500" />
                            <span className="text-gray-300">{exercise.reps} reps</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Dumbbell size={14} className="text-primary-500" />
                            <span className="text-gray-300">{exercise.equipment}</span>
                          </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-dark-800/50 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Info size={14} className="text-primary-500" />
                            <span className="text-sm font-semibold text-white">Pro Tips</span>
                          </div>
                          <ul className="space-y-1">
                            {exercise.tips.map((tip, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                                <ChevronRight size={12} className="text-primary-500 shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-[500px] text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-primary-500/10 flex items-center justify-center mb-6">
                    <Dumbbell className="w-10 h-10 text-primary-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Select a Muscle Group
                  </h3>
                  <p className="text-gray-400 max-w-sm">
                    Click on any muscle group on the body diagram to view targeted 
                    exercises with detailed instructions.
                  </p>

                  {/* Quick select buttons */}
                  <div className="flex flex-wrap gap-2 mt-8 justify-center">
                    {muscleGroups.map((group) => (
                      <button
                        key={group.id}
                        onClick={() => setSelectedMuscle(group.id)}
                        className="px-4 py-2 rounded-full text-sm bg-dark-700 text-gray-300 hover:bg-primary-500 hover:text-white transition-all"
                      >
                        {group.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
