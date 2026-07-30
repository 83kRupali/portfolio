import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaGithub,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";

const techIcons = [
  {
    icon: <FaReact size={28} className="text-cyan-400" />,
    className: "-top-6 left-1/2 -translate-x-1/2",
    delay: 0,
  },
  {
    icon: <FaNodeJs size={28} className="text-green-500" />,
    className: "top-1/2 -right-6 -translate-y-1/2",
    delay: 0.3,
  },
  {
    icon: <SiMongodb size={28} className="text-green-400" />,
    className: "bottom-0 left-10",
    delay: 0.6,
  },
  {
    icon: <FaJava size={28} className="text-orange-400" />,
    className: "top-16 left-0",
    delay: 0.8,
  },
  {
    icon: <SiTailwindcss size={28} className="text-sky-400" />,
    className: "bottom-14 right-0",
    delay: 1,
  },
  {
    icon: <FaGithub size={28} className="text-white" />,
    className: "top-10 right-10",
    delay: 1.2,
  },
];

const Profile3D = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="flex justify-center"
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: "easeInOut",
        }}
        className="relative w-[380px] h-[380px] lg:w-[480px] lg:h-[480px]"
      >
        {/* Purple Glow */}
        <div className="absolute inset-0 rounded-full bg-purple-600/30 blur-[100px]" />

        {/* Blue Glow */}
        <div className="absolute inset-8 rounded-full bg-cyan-500/20 blur-[120px]" />

        {/* Ring 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-cyan-400/30"
        />

        {/* Ring 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            repeat: Infinity,
            duration: 28,
            ease: "linear",
          }}
          className="absolute inset-6 rounded-full border border-purple-400/30"
        />

        {/* Ring 3 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 40,
            ease: "linear",
          }}
          className="absolute inset-12 rounded-full border border-pink-500/20"
        />

        {/* Image */}
        <motion.div
          whileHover={{
            rotateY: 15,
            rotateX: -10,
            scale: 1.05,
          }}
          transition={{
            type: "spring",
            stiffness: 150,
          }}
          className="absolute inset-12 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_70px_rgba(168,85,247,.35)] backdrop-blur-xl"
        >
          <img
            src="https://res.cloudinary.com/dknz9umvs/image/upload/v1785422044/profile1_olhz5z.jpg"
            alt="Rupali Ramteke"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Tech Icons */}
        {techIcons.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -8, 0],
            }}
            transition={{
              delay: tech.delay,
              duration: 3,
              repeat: Infinity,
            }}
            className={`absolute ${tech.className}
              w-14 h-14
              rounded-2xl
              bg-white/10
              backdrop-blur-xl
              border
              border-white/20
              flex
              items-center
              justify-center
              shadow-xl`}
          >
            {tech.icon}
          </motion.div>
        ))}

        {/* Floating Badge */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute bottom-6 right-6
            px-6 py-3
            rounded-2xl
            bg-gradient-to-r
            from-purple-600
            to-pink-500
            shadow-2xl"
        >
          <h3 className="font-bold text-white">
            B.Tech
          </h3>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="absolute top-8 left-4
            px-5 py-4
            rounded-2xl
            bg-white/10
            backdrop-blur-xl
            border
            border-white/20"
        >
          <p className="text-xs text-gray-300">
            Building
          </p>

          <h3 className="font-bold text-xl">
            Modern
          </h3>

          <p className="text-sm text-cyan-300">
            Web Apps
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Profile3D;


