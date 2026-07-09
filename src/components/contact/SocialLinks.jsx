import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  Github,
  Linkedin,
  Download,
  ExternalLink,
} from "lucide-react";

const socials = [
  {
    name: "GitHub",
    icon: Github,
    link: "https://github.com/83kRupali",
    color: "#24292e",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    link: "https://linkedin.com/in/83krupali",
    color: "#0077B5",
  },
  {
    name: "LeetCode",
    icon: ExternalLink,
    link: "https://leetcode.com/u/Rupali_Ramteke/",
    color: "#FFA116",
  },
  {
    name: "GeeksforGeeks",
    icon: ExternalLink,
    link: "https://www.geeksforgeeks.org/user/rupaliramapuv/",
    color: "#2F8D46",
  },
];

const SocialLinks = () => {
  return (
    <div className="space-y-8">

      {/* Heading */}

      <div>
        <h2 className="text-3xl font-bold text-white">
          Connect With Me
        </h2>

        <p className="text-gray-400 mt-2">
          Let's connect on different platforms.
        </p>
      </div>

      {/* Social Icons */}

      <div className="grid grid-cols-2 gap-5">

        {socials.map((social, index) => {
          const Icon = social.icon;

          return (
            <Tilt
              key={index}
              glareEnable
              glareMaxOpacity={0.2}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
            >
              <motion.a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 flex flex-col items-center justify-center transition-all duration-300 hover:border-cyan-400/40"
              >
                {/* Glow */}

                <div
                  className="absolute w-24 h-24 rounded-full blur-3xl opacity-20 group-hover:opacity-50 transition"
                  style={{
                    background: social.color,
                  }}
                />

                <div
                  className="relative z-10 w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-lg"
                  style={{
                    background: social.color,
                  }}
                >
                  <Icon size={26} />
                </div>

                <h3 className="relative z-10 mt-4 text-white font-semibold">
                  {social.name}
                </h3>

              </motion.a>
            </Tilt>
          );
        })}

      </div>

      {/* Resume Button */}

      <motion.a
        href="/src/assets/Resume.pdf"
        target="_blank"
        whileHover={{
          scale: 1.03,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 py-4 text-white font-semibold shadow-lg hover:shadow-cyan-500/30 transition"
      >
        <Download size={20} />

        Download Resume
      </motion.a>

    </div>
  );
};

export default SocialLinks;