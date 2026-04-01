import { motion } from "framer-motion";
import { useMemo } from "react";

// Morphing blob background (persistent)
export function MorphingBlob() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full morph"
        style={{
          background: "var(--gradient-primary)",
          opacity: 0.04,
          filter: "blur(60px)",
          top: "-10%",
          right: "10%",
        }}
      />
    </div>
  );
}

// Landing page - Gradient orbs
export function GradientOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--cyan) / 0.3), transparent 70%)",
          top: "-20%",
          left: "-10%",
          filter: "blur(80px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--violet) / 0.25), transparent 70%)",
          top: "30%",
          right: "-15%",
          filter: "blur(80px)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--rose) / 0.2), transparent 70%)",
          bottom: "-10%",
          left: "30%",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// Auth page - Aurora waves
export function AuroraWaves() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-[200%] h-32"
          style={{
            background: `linear-gradient(90deg, 
              transparent, 
              hsl(var(--cyan) / ${0.1 - i * 0.02}), 
              hsl(var(--violet) / ${0.15 - i * 0.03}), 
              hsl(var(--rose) / ${0.1 - i * 0.02}), 
              transparent
            )`,
            top: `${30 + i * 15}%`,
            filter: `blur(${40 + i * 10}px)`,
          }}
          animate={{
            x: ["-50%", "0%"],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// Dashboard - Constellation background
export function ConstellationBg() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 2 + Math.random() * 2,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-1 h-1 rounded-full bg-cyan"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      {[0, 1].map((i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute h-[1px] w-20"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--cyan)), transparent)",
            top: `${20 + i * 30}%`,
          }}
          animate={{
            x: ["-100%", "200vw"],
            y: [0, 50],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 5 + 2,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Swipe page - Hearts background
export function HeartsBg() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 4,
        size: 12 + Math.random() * 12,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="absolute text-rose/20"
          style={{
            left: `${heart.x}%`,
            bottom: "-10%",
            fontSize: heart.size,
          }}
          animate={{
            y: [0, "-120vh"],
            x: [0, Math.sin(heart.id) * 50],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

// Team Builder - Hex grid background
export function HexGridBg() {
  const hexagons = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 30 + Math.random() * 40,
        delay: Math.random() * 3,
        duration: 4 + Math.random() * 3,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hexagons.map((hex) => (
        <motion.div
          key={hex.id}
          className="absolute border border-emerald/20"
          style={{
            left: `${hex.x}%`,
            top: `${hex.y}%`,
            width: hex.size,
            height: hex.size,
            clipPath:
              "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.1, 1],
            rotate: [0, 30, 0],
          }}
          transition={{
            duration: hex.duration,
            repeat: Infinity,
            delay: hex.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Chat - Bubbles background
export function BubblesBg() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 20 + Math.random() * 40,
        delay: Math.random() * 5,
        duration: 10 + Math.random() * 5,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full border border-violet/20 bg-violet/5"
          style={{
            left: `${bubble.x}%`,
            bottom: "-10%",
            width: bubble.size,
            height: bubble.size,
          }}
          animate={{
            y: [0, "-120vh"],
            scale: [1, 1.2, 1],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Hackathons - Sparkles background
export function SparklesBg() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 1.5 + Math.random() * 1,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-amber"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            rotate: [0, 180],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: sparkle.duration,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={`star-${i}`}
          className="absolute text-amber/30 text-2xl"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}

// Profile - Orbit background
export function OrbitBg() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-violet/10"
          style={{
            width: 200 + i * 150,
            height: 200 + i * 150,
          }}
          animate={{
            rotate: i % 2 === 0 ? [0, 360] : [360, 0],
          }}
          transition={{
            duration: 30 + i * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-violet/40"
            style={{
              top: "50%",
              left: -4,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

// Network graph SVG for landing/auth
export function NetworkGraph({ className }) {
  const nodes = [
    { x: 50, y: 50 },
    { x: 150, y: 30 },
    { x: 120, y: 100 },
    { x: 200, y: 80 },
    { x: 80, y: 130 },
    { x: 180, y: 140 },
    { x: 250, y: 50 },
    { x: 30, y: 90 },
  ];

  const connections = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 5],
    [4, 5],
    [1, 6],
    [0, 7],
    [2, 7],
  ];

  return (
    <svg viewBox="0 0 280 170" className={className}>
      {connections.map(([from, to], i) => (
        <motion.line
          key={i}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          stroke="url(#line-gradient)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{
            duration: 1,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        />
      ))}
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x}
          cy={node.y}
          r="6"
          fill="url(#node-gradient)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: i * 0.1,
            ease: "backOut",
          }}
        />
      ))}
      {[0, 3, 5].map((i) => (
        <motion.circle
          key={`pulse-${i}`}
          cx={nodes[i].x}
          cy={nodes[i].y}
          r={6} // ✅ number (not string)
          fill="none"
          stroke="hsl(var(--cyan))"
          strokeWidth="2"
          initial={{ r: 6, opacity: 0.5 }} // 🔥 FIX
          animate={{
            r: [6, 15],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeOut",
          }}
        />
      ))}
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--cyan))" />
          <stop offset="100%" stopColor="hsl(var(--violet))" />
        </linearGradient>
        <linearGradient id="node-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--cyan))" />
          <stop offset="100%" stopColor="hsl(var(--violet))" />
        </linearGradient>
      </defs>
    </svg>
  );
}
