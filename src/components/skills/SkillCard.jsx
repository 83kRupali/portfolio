import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const SkillCard = ({ icon: Icon, name, color }) => {
  return (
    <Tilt
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      glareEnable={true}
      glareMaxOpacity={0.25}
      perspective={1200}
      scale={1.05}
      transitionSpeed={1500}
    >
      <motion.div
        whileHover={{
          y: -10,
          rotateX: 8,
          rotateY: 8,
        }}
        className="
        relative
        w-40
        h-44
        rounded-3xl
        bg-[#111827]/80
        backdrop-blur-xl
        border
        border-white/10
        flex
        flex-col
        justify-center
        items-center
        overflow-hidden
        shadow-[0_20px_60px_rgba(0,0,0,.45)]
        transition-all
        duration-500
        group
      "
      >
        {/* Glow */}

        <div
          className="absolute w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-all"
          style={{
            background: color,
          }}
        />

        {/* Icon */}

        <Icon
          size={65}
          color={color}
          className="relative z-10 group-hover:scale-125 group-hover:rotate-12 transition duration-500"
        />

        {/* Name */}

        <h3 className="relative z-10 mt-6 text-white text-lg font-semibold tracking-wide">
          {name}
        </h3>
      </motion.div>
    </Tilt>
  );
};

export default SkillCard;






