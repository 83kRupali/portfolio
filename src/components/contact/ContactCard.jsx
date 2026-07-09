import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const ContactCard = ({ icon: Icon, title, value, href, color }) => {
  return (
    <Tilt
      glareEnable
      glareMaxOpacity={0.2}
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      perspective={1500}
      scale={1.03}
    >
      <motion.a
        href={href}
        whileHover={{ y: -8 }}
        className="group relative flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 overflow-hidden transition-all duration-500 hover:border-cyan-400/40"
      >
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition"
          style={{ background: color }}
        />

        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg"
          style={{ background: color }}
        >
          <Icon size={28} />
        </div>

        <h3 className="mt-5 text-white font-bold text-lg">
          {title}
        </h3>

        <p className="mt-2 text-gray-400 text-center text-sm break-all">
          {value}
        </p>
      </motion.a>
    </Tilt>
  );
};

export default ContactCard;