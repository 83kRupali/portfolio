
import {
  Building,
  Calendar,
  Award,
  ExternalLink,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

const achievements = [
  "Built a secure authentication system with Login, Signup and Role-based Access.",
  "Developed a complete Employee Management System using CRUD operations.",
  "Designed and developed an E-Commerce platform with shopping cart functionality.",
  "Worked on REST APIs, MongoDB integration and responsive UI development.",
];

const technologies = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "REST API",
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-32 bg-[#050816] overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-600/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[150px]" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-20"
        >
          <p className="text-cyan-400 uppercase tracking-[4px]">
            My Journey
          </p>

          <h2 className="text-5xl font-black mt-4 text-white">
            Professional
            <span className="text-purple-400"> Experience</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Real-world development experience building modern applications.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-cyan-400 rounded-full" />

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="md:ml-24"
          >
            <Tilt
              glareEnable
              glareMaxOpacity={0.2}
              perspective={2000}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
            >
              <div
                className="
                relative
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-10
                overflow-hidden
                shadow-[0_20px_80px_rgba(139,92,246,.15)]
                hover:border-purple-500/40
                transition-all
                duration-500
              "
              >
                {/* Glow */}

                <div className="absolute -top-20 -right-20 w-56 h-56 bg-purple-600/20 blur-[100px]" />

                {/* Timeline Dot */}

                <div className="hidden md:flex absolute -left-[73px] top-10 w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 items-center justify-center shadow-xl">
                  <Building className="text-white" size={18} />
                </div>

                {/* Header */}

                <div className="flex flex-col lg:flex-row lg:justify-between gap-6">

                  <div>

                    <h3 className="text-3xl font-bold text-white">
                      Full Stack Developer Intern
                    </h3>

                    <div className="flex items-center gap-2 mt-2 text-purple-300">
                      <Building size={18} />
                      Prodigy InfoTech
                    </div>

                    <div className="flex items-center gap-2 mt-3 text-gray-400">
                      <Calendar size={17} />
                      July 2025 • 1 Month
                    </div>

                    <div className="flex items-center gap-2 mt-2 text-gray-400">
                      <MapPin size={17} />
                      Remote
                    </div>

                  </div>

                  <div>
                    <span className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold">
                      Internship
                    </span>
                  </div>

                </div>

                {/* Achievements */}

                <div className="mt-10">

                  <h4 className="text-xl font-semibold text-white mb-6">
                    Key Achievements
                  </h4>

                  <div className="space-y-5">

                    {achievements.map((item, index) => (

                      <motion.div
                        key={index}
                        whileHover={{ x: 8 }}
                        className="flex gap-4 items-start"
                      >
                        <div className="mt-2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />

                        <p className="text-gray-300 leading-7">
                          {item}
                        </p>

                      </motion.div>

                    ))}

                  </div>

                </div>

                {/* Technologies */}

                <div className="mt-12">

                  <h4 className="text-xl font-semibold text-white mb-5">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-4">

                    {technologies.map((tech) => (

                      <motion.div
                        key={tech}
                        whileHover={{
                          y: -8,
                          scale: 1.08,
                        }}
                        className="
                        px-5
                        py-3
                        rounded-2xl
                        border
                        border-cyan-400/30
                        bg-cyan-400/10
                        text-cyan-300
                        cursor-pointer
                      "
                      >
                        {tech}
                      </motion.div>

                    ))}

                  </div>

                </div>

                {/* Certificate */}

                <motion.a
                  whileHover={{
                    scale: 1.05,
                    boxShadow:
                      "0px 0px 35px rgb(168,85,247)"
                  }}
                  href="https://res.cloudinary.com/dknz9umvs/image/upload/v1757842482/Certificate_page-0001_ckivnd.jpg"
                  target="_blank"
                  className="
                  inline-flex
                  items-center
                  gap-3
                  mt-12
                  px-7
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  text-white
                  font-semibold
                "
                >
                  <Award size={20} />

                  Internship Certificate

                  <ExternalLink size={18} />

                </motion.a>

              </div>
            </Tilt>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Experience;