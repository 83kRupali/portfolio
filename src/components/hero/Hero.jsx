
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import HeroBackground from "./HeroBackground";
import Profile3D from "./Profile3D";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white" id="hero">

      {/* Animated Background */}
      <HeroBackground />

      <div className="container mx-auto max-w-7xl px-6 lg:px-12 relative z-20">

        <div className="grid lg:grid-cols-2 items-center min-h-screen gap-16">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Tilt
              glareEnable
              glareMaxOpacity={0.25}
              perspective={2000}
              scale={1.02}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              className="rounded-3xl"
            >
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-10 shadow-[0_20px_80px_rgba(139,92,246,.15)]">

                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: .3 }}
                  className="inline-block px-5 py-2 mt-9 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300"
                >
                  👋 Hello, I'm
                </motion.span>

                {/* <motion.h1
                  initial={{ y: 40 }}
                  animate={{ y: 0 }}
                  transition={{ delay: .4 }}
                  className="mt-6 text-5xl lg:text-7xl font-black leading-tight"
                >
                  Rupali
                  <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                    Ramteke
                  </span>
                </motion.h1> */}

<motion.h1
  initial={{ y: 40 }}
  animate={{ y: 0 }}
  transition={{ delay: 0.4 }}
  className="mt-6 text-5xl lg:text-5xl font-black leading-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent whitespace-nowrap"
>
  Rupali Ramteke
</motion.h1>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: .7 }}
                  className="mt-5 text-2xl text-cyan-300 font-semibold"
                >
                  Full Stack Developer
                </motion.h2>

                <div className="flex items-center gap-2 mt-4 text-gray-300">
                  <MapPin size={18} />
                  Pune, Maharashtra
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: .9 }}
                  className="mt-8 text-gray-300 leading-8 text-lg"
                >
                  {/* Passionate Full Stack Developer with expertise in
                  React, Node.js, Java, MongoDB and modern web
                  technologies. I love crafting interactive,
                  scalable and visually stunning digital experiences. */}
                  Enthusiastic and dedicated Computer Engineering student with a passion for turning ideas into impactful technology solutions.
Interested in backend development and building applications that solve real-world problems. Experienced in Java, Spring Boot,
React.js, and AI/ML through academic projects. Always eager to learn new technologies, explore innovative ideas, and contribute to
meaningful projects while continuously growing as a software developer.
                </motion.p>

                {/* Buttons */}

                <div className="flex flex-wrap gap-5 mt-10">

                  <motion.a
                    whileHover={{
                      scale: 1.08,
                      boxShadow: "0px 0px 35px rgb(168,85,247)"
                    }}
                    whileTap={{ scale: .95 }}
                    href="mailto:rupali.22310690@viit.ac.in"
                    className="flex items-center gap-3 rounded-xl px-7 py-4 bg-gradient-to-r from-purple-600 to-pink-500 font-semibold"
                  >
                    <Mail size={18} />
                    Contact Me
                  </motion.a>

                  <motion.a
                    whileHover={{
                      scale: 1.08,
                      borderColor: "#06b6d4"
                    }}
                    href="https://drive.google.com/file/d/1SC5tTk_HfD5mxkkDgFOvcfFyWPDnvOx8/view?usp=drive_link"
                    target="_blank"
                    className="flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 backdrop-blur-lg"
                  >
                    <ExternalLink size={18} />
                    Resume
                  </motion.a>

                </div>

                {/* Contact */}

                <div className="flex flex-wrap gap-6 mt-10 text-gray-300">

                  <div className="flex items-center gap-2">
                    <Phone size={18} />
                    +91 9373080596
                  </div>

                </div>

                {/* Social Icons */}

                <div className="flex gap-5 mt-12">

                  {[
                    {
                      icon: <Github size={22} />,
                      link: "https://github.com/83kRupali",
                    },
                    {
                      icon: <Linkedin size={22} />,
                      link: "https://linkedin.com/in/83krupali",
                    },
                    {
                      icon: <ExternalLink size={22} />,
                      link: "https://leetcode.com/u/Rupali_Ramteke/",
                    },
                  ].map((item, index) => (

                    <motion.a
                      key={index}
                      href={item.link}
                      target="_blank"
                      whileHover={{
                        rotate: 10,
                        scale: 1.2,
                        y: -6,
                      }}
                      className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:border-purple-500 transition-all duration-300"
                    >
                      {item.icon}
                    </motion.a>

                  ))}

                </div>

              </div>
            </Tilt>
          </motion.div>

          {/* RIGHT */}

          <Profile3D />

        </div>

      </div>

    </section>
  );
};

export default Hero;












