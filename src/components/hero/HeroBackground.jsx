import { motion } from "framer-motion";

const particles = [...Array(30)];

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Base Gradient */}
      <div className="absolute inset-0 bg-[#050816]" />

      {/* Animated Purple Glow */}
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-20
        w-[500px]
        h-[500px]
        rounded-full
        bg-purple-600/30
        blur-[150px]"
      />

      {/* Animated Cyan Glow */}
      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 100, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "easeInOut",
        }}
        className="absolute
        bottom-0
        right-0
        w-[450px]
        h-[450px]
        rounded-full
        bg-cyan-500/20
        blur-[140px]"
      />

      {/* Pink Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[350px]
        h-[350px]
        rounded-full
        bg-pink-500/10
        blur-[120px]"
      />

      {/* Grid Overlay */}
      <div
        className="
        absolute
        inset-0
        opacity-20
        [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
        [background-size:50px_50px]
        "
      />

      {/* Animated Horizontal Lines */}
      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute inset-0"
      >
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"
            style={{
              top: `${i * 12}%`,
            }}
          />
        ))}
      </motion.div>

      {/* Floating Particles */}
      {particles.map((_, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() * 5 + 2,
            height: Math.random() * 5 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random(),
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Top Gradient */}
      <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-black/50 to-transparent" />

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent" />

      {/* Radial Glow */}
      <div
        className="absolute
        inset-0
        bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.08),transparent_65%)]"
      />
    </div>
  );
};

export default HeroBackground;