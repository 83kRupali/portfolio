import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Github, ExternalLink } from "lucide-react";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Tilt
        glareEnable
        glareMaxOpacity={0.15}
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        perspective={1800}
        scale={1.02}
      >
        <div
          className="
          group
          flex
          flex-col
          h-[700px]
          rounded-3xl
          overflow-hidden
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          hover:border-cyan-400/40
          transition-all
          duration-500
          shadow-[0_20px_60px_rgba(0,0,0,.35)]
        "
        >
          {/* Image */}

          <div className="relative h-56 overflow-hidden">

            <img
              src={project.image}
              alt={project.title}
              className="
                w-full
                h-full
                object-cover
                transition-all
                duration-700
                group-hover:scale-110
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

            <span
              className={`
                absolute
                top-4
                left-4
                px-4
                py-1
                rounded-full
                text-xs
                font-semibold
                text-white
                bg-gradient-to-r
                ${project.color}
              `}
            >
              {project.type}
            </span>

          </div>

          {/* Content */}

          <div className="flex flex-col flex-1 p-6">

            {/* Title */}

            <h3 className="text-2xl font-bold text-white">
              {project.title}
            </h3>

            {/* Description */}

            <p
              className="
                mt-4
                text-gray-300
                leading-7
                h-[120px]
                overflow-hidden
              "
            >
              {project.description}
            </p>

          
  

            {/* Tech Stack */}

<div className="mt-6">
  <h4 className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
    Tech Stack
  </h4>

  <div className="grid grid-cols-2 gap-3">
    {project.tech.map((tech) => (
      <div
        key={tech}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          bg-white/5
          border
          border-cyan-500/20
          px-3
          py-2
          text-gray-200
          text-sm
          hover:border-cyan-400
          hover:bg-cyan-500/10
          transition-all
        "
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>

        {tech}
      </div>
    ))}
  </div>
</div>
            {/* Buttons */}

            <div className="mt-auto flex gap-3 pt-6">

              <motion.a
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex-1
                  flex
                  justify-center
                  items-center
                  gap-2
                  rounded-xl
                  py-3
                  font-semibold
                  text-white
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                "
              >
                <Github size={18} />

                GitHub

              </motion.a>

              {project.demo && (

                <motion.a
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-14
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    flex
                    justify-center
                    items-center
                    hover:bg-cyan-500
                    transition
                  "
                >
                  <ExternalLink size={18} />
                </motion.a>

              )}

            </div>

          </div>

        </div>

      </Tilt>

    </motion.div>
  );
};

export default ProjectCard;




