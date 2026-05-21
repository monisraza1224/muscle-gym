"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MuscleBodyProps {
  onMuscleSelect: (muscleId: string) => void;
  selectedMuscle: string | null;
}

const muscleLabels: Record<string, { name: string; x: number; y: number }> = {
  chest: { name: "Chest", x: 150, y: 145 },
  shoulders: { name: "Shoulders", x: 75, y: 110 },
  arms: { name: "Arms", x: 55, y: 175 },
  core: { name: "Core", x: 150, y: 210 },
  legs: { name: "Legs", x: 125, y: 310 },
  back: { name: "Back", x: 410, y: 145 },
};

export default function MuscleBody({ onMuscleSelect, selectedMuscle }: MuscleBodyProps) {
  const [hoveredMuscle, setHoveredMuscle] = useState<string | null>(null);
  const [view, setView] = useState<"front" | "back">("front");

  const getMuscleClass = (muscleId: string) => {
    let classes = "muscle-group transition-all duration-300 cursor-pointer ";
    if (selectedMuscle === muscleId) classes += "active ";
    return classes;
  };

  const getMuscleStyle = (muscleId: string) => {
    const isHovered = hoveredMuscle === muscleId;
    const isSelected = selectedMuscle === muscleId;

    if (isSelected) {
      return { fill: "#EA580C", stroke: "#F97316", strokeWidth: 1, filter: "url(#glow)" };
    }
    if (isHovered) {
      return { fill: "#F97316", stroke: "#FB923C", strokeWidth: 1, filter: "url(#glow)" };
    }
    return { fill: "#3a3a3a", stroke: "#555", strokeWidth: 0.5 };
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* View toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setView("front")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            view === "front"
              ? "bg-primary-500 text-white"
              : "bg-dark-700 text-gray-400 hover:bg-dark-600"
          }`}
        >
          Front View
        </button>
        <button
          onClick={() => setView("back")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            view === "back"
              ? "bg-primary-500 text-white"
              : "bg-dark-700 text-gray-400 hover:bg-dark-600"
          }`}
        >
          Back View
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0, rotateY: -90 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <svg
            viewBox="0 0 300 500"
            className="w-[280px] sm:w-[320px] h-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="bodyOutline" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#555" />
                <stop offset="100%" stopColor="#333" />
              </linearGradient>
            </defs>

            {/* Body outline */}
            <g stroke="#444" strokeWidth="1" fill="none">
              {/* Head */}
              <ellipse cx="150" cy="45" rx="25" ry="30" fill="#2a2a2a" />
              {/* Neck */}
              <rect x="140" y="72" width="20" height="15" fill="#2a2a2a" rx="3" />
            </g>

            {view === "front" ? (
              <>
                {/* FRONT VIEW */}
                {/* Shoulders */}
                <g
                  className={getMuscleClass("shoulders")}
                  style={getMuscleStyle("shoulders")}
                  onClick={() => onMuscleSelect("shoulders")}
                  onMouseEnter={() => setHoveredMuscle("shoulders")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M110,87 Q90,90 78,105 Q72,115 75,130 L95,125 Q100,110 110,95 Z" />
                  <path d="M190,87 Q210,90 222,105 Q228,115 225,130 L205,125 Q200,110 190,95 Z" />
                </g>

                {/* Chest */}
                <g
                  className={getMuscleClass("chest")}
                  style={getMuscleStyle("chest")}
                  onClick={() => onMuscleSelect("chest")}
                  onMouseEnter={() => setHoveredMuscle("chest")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M110,95 Q115,87 150,87 Q185,87 190,95 L195,130 Q175,145 150,148 Q125,145 105,130 Z" />
                </g>

                {/* Arms (Biceps) */}
                <g
                  className={getMuscleClass("arms")}
                  style={getMuscleStyle("arms")}
                  onClick={() => onMuscleSelect("arms")}
                  onMouseEnter={() => setHoveredMuscle("arms")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  {/* Left arm */}
                  <path d="M75,130 Q68,155 62,180 Q58,200 60,210 L78,210 Q82,195 85,175 Q90,155 95,125 Z" />
                  {/* Left forearm */}
                  <path d="M60,210 Q55,235 52,260 Q50,275 55,280 L72,278 Q75,260 76,240 Q78,225 78,210 Z" />
                  {/* Right arm */}
                  <path d="M225,130 Q232,155 238,180 Q242,200 240,210 L222,210 Q218,195 215,175 Q210,155 205,125 Z" />
                  {/* Right forearm */}
                  <path d="M240,210 Q245,235 248,260 Q250,275 245,280 L228,278 Q225,260 224,240 Q222,225 222,210 Z" />
                </g>

                {/* Core / Abs */}
                <g
                  className={getMuscleClass("core")}
                  style={getMuscleStyle("core")}
                  onClick={() => onMuscleSelect("core")}
                  onMouseEnter={() => setHoveredMuscle("core")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M120,150 Q118,148 105,130 L105,135 Q110,180 115,220 Q118,240 120,255 L150,260 L180,255 Q182,240 185,220 Q190,180 195,135 L195,130 Q182,148 180,150 Q170,155 150,158 Q130,155 120,150 Z" />
                  {/* Abs lines */}
                  <line x1="150" y1="155" x2="150" y2="252" stroke="#555" strokeWidth="0.5" />
                  <line x1="125" y1="170" x2="175" y2="170" stroke="#555" strokeWidth="0.3" />
                  <line x1="125" y1="192" x2="175" y2="192" stroke="#555" strokeWidth="0.3" />
                  <line x1="127" y1="214" x2="173" y2="214" stroke="#555" strokeWidth="0.3" />
                  <line x1="130" y1="236" x2="170" y2="236" stroke="#555" strokeWidth="0.3" />
                </g>

                {/* Legs */}
                <g
                  className={getMuscleClass("legs")}
                  style={getMuscleStyle("legs")}
                  onClick={() => onMuscleSelect("legs")}
                  onMouseEnter={() => setHoveredMuscle("legs")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  {/* Left quad */}
                  <path d="M120,260 Q110,290 105,320 Q100,350 100,375 Q102,390 110,395 L140,395 Q145,380 145,365 Q148,330 150,300 L150,260 Z" />
                  {/* Right quad */}
                  <path d="M180,260 Q190,290 195,320 Q200,350 200,375 Q198,390 190,395 L160,395 Q155,380 155,365 Q152,330 150,300 L150,260 Z" />
                  {/* Left shin */}
                  <path d="M110,395 Q105,420 103,445 Q102,460 108,475 L138,475 Q142,460 140,445 Q140,420 140,395 Z" />
                  {/* Right shin */}
                  <path d="M190,395 Q195,420 197,445 Q198,460 192,475 L162,475 Q158,460 160,445 Q160,420 160,395 Z" />
                </g>
              </>
            ) : (
              <>
                {/* BACK VIEW */}
                {/* Shoulders (rear) */}
                <g
                  className={getMuscleClass("shoulders")}
                  style={getMuscleStyle("shoulders")}
                  onClick={() => onMuscleSelect("shoulders")}
                  onMouseEnter={() => setHoveredMuscle("shoulders")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M110,87 Q90,90 78,105 Q72,115 75,130 L95,125 Q100,110 110,95 Z" />
                  <path d="M190,87 Q210,90 222,105 Q228,115 225,130 L205,125 Q200,110 190,95 Z" />
                </g>

                {/* Back */}
                <g
                  className={getMuscleClass("back")}
                  style={getMuscleStyle("back")}
                  onClick={() => onMuscleSelect("back")}
                  onMouseEnter={() => setHoveredMuscle("back")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M110,90 Q115,87 150,87 Q185,87 190,90 L200,135 Q195,170 190,200 Q185,220 180,240 L150,248 L120,240 Q115,220 110,200 Q105,170 100,135 Z" />
                  {/* Spine line */}
                  <line x1="150" y1="90" x2="150" y2="245" stroke="#555" strokeWidth="0.5" />
                  {/* Lat lines */}
                  <path d="M120,110 Q130,130 125,160" stroke="#555" strokeWidth="0.3" fill="none" />
                  <path d="M180,110 Q170,130 175,160" stroke="#555" strokeWidth="0.3" fill="none" />
                </g>

                {/* Arms (Triceps) */}
                <g
                  className={getMuscleClass("arms")}
                  style={getMuscleStyle("arms")}
                  onClick={() => onMuscleSelect("arms")}
                  onMouseEnter={() => setHoveredMuscle("arms")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M75,130 Q68,155 62,180 Q58,200 60,210 L78,210 Q82,195 85,175 Q90,155 95,125 Z" />
                  <path d="M60,210 Q55,235 52,260 Q50,275 55,280 L72,278 Q75,260 76,240 Q78,225 78,210 Z" />
                  <path d="M225,130 Q232,155 238,180 Q242,200 240,210 L222,210 Q218,195 215,175 Q210,155 205,125 Z" />
                  <path d="M240,210 Q245,235 248,260 Q250,275 245,280 L228,278 Q225,260 224,240 Q222,225 222,210 Z" />
                </g>

                {/* Glutes / Lower Back */}
                <g
                  className={getMuscleClass("core")}
                  style={getMuscleStyle("core")}
                  onClick={() => onMuscleSelect("core")}
                  onMouseEnter={() => setHoveredMuscle("core")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M120,240 Q115,250 115,260 Q115,275 120,280 L150,285 L180,280 Q185,275 185,260 Q185,250 180,240 L150,248 Z" />
                </g>

                {/* Legs (Hamstrings / Calves) */}
                <g
                  className={getMuscleClass("legs")}
                  style={getMuscleStyle("legs")}
                  onClick={() => onMuscleSelect("legs")}
                  onMouseEnter={() => setHoveredMuscle("legs")}
                  onMouseLeave={() => setHoveredMuscle(null)}
                >
                  <path d="M120,280 Q110,310 105,340 Q100,365 102,390 L140,390 Q145,370 148,340 L150,285 Z" />
                  <path d="M180,280 Q190,310 195,340 Q200,365 198,390 L160,390 Q155,370 152,340 L150,285 Z" />
                  <path d="M102,390 Q100,420 100,445 Q100,460 108,475 L138,475 Q142,460 140,440 Q140,420 140,390 Z" />
                  <path d="M198,390 Q200,420 200,445 Q200,460 192,475 L162,475 Q158,460 160,440 Q160,420 160,390 Z" />
                </g>
              </>
            )}
          </svg>

          {/* Hover label */}
          <AnimatePresence>
            {hoveredMuscle && muscleLabels[hoveredMuscle] && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute pointer-events-none bg-primary-500 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg"
                style={{
                  left:
                    view === "back" && hoveredMuscle === "back"
                      ? `${muscleLabels[hoveredMuscle].x - 250}px`
                      : `${muscleLabels[hoveredMuscle].x - 100}px`,
                  top: `${muscleLabels[hoveredMuscle].y}px`,
                }}
              >
                {muscleLabels[hoveredMuscle].name}
                <div className="text-[10px] font-normal opacity-80">Click to view exercises</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Instructions */}
      <p className="text-gray-400 text-sm mt-4 text-center">
        Click on any muscle group to view exercises
      </p>
    </div>
  );
}
