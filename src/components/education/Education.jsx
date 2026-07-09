import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  FaGraduationCap,
  FaUniversity,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

const education = [
  {
    degree: "B.Tech in Computer Engineering",
    institution: "Vishwakarma Institute of Information Technology",
    location: "Pune, Maharashtra",
    duration: "2023 - Present",
    grade: "CGPA 8.55",
    current: true,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Bhawanjibhai Chauhan College",
    location: "Chandrapur, Maharashtra",
    duration: "2021 - 2023",
    grade: "82.67%",
    current: false,
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Priyadarshani Kanya Vidyalaya",
    location: "Chandrapur, Maharashtra",
    duration: "2021",
    grade: "95.80%",
    current: false,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-28 bg-[#050816] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[140px]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400">
            Academic Journey
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Education
          </h2>

          <p className="text-gray-400 mt-5">
            Building a strong foundation in Computer Engineering.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute left-5 top-0 w-1 rounded-full bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500"
          />

          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -120 : 120,
                rotateY: 25,
                scale: 0.85,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.25,
              }}
              className="relative pl-16 mb-14"
            >
              {/* Animated Dot */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  boxShadow: [
                    "0 0 0px #8b5cf6",
                    "0 0 25px #8b5cf6",
                    "0 0 0px #8b5cf6",
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="absolute left-0 top-8 w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center shadow-xl"
              >
                <FaGraduationCap className="text-white text-lg" />
              </motion.div>

              <Tilt
                glareEnable
                glareMaxOpacity={0.25}
                perspective={1800}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                scale={1.02}
              >
                <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 overflow-hidden hover:border-cyan-400/40 transition duration-500 shadow-[0_20px_80px_rgba(139,92,246,.15)]">
                  {/* Glow */}
                  <div className="absolute -top-20 -right-20 w-60 h-60 bg-purple-500/20 blur-[120px]" />

                  {/* Status */}
                  <span
                    className={`absolute top-6 right-6 px-4 py-2 rounded-full text-sm font-semibold ${
                      edu.current
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-white/10 text-gray-300"
                    }`}
                  >
                    {edu.current ? "Current" : "Completed"}
                  </span>

                  <h3 className="text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-3 text-cyan-300">
                      <FaUniversity />
                      <span>{edu.institution}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400">
                      <FaMapMarkerAlt />
                      <span>{edu.location}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400">
                      <FaCalendarAlt />
                      <span>{edu.duration}</span>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between items-center">
                    <span className="text-gray-400">
                      Academic Performance
                    </span>

                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      className="text-2xl font-bold text-cyan-400"
                    >
                      {edu.grade}
                    </motion.span>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;







