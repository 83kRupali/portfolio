
import SkillCard from "./SkillCard";

import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiBootstrap,
  SiTailwindcss,
  SiSpringboot,
} from "react-icons/si";

import { FaBrain, FaRobot } from "react-icons/fa6";

const skills = [
  { icon: FaJava, name: "Java", color: "#F89820" },
  { icon: SiSpringboot, name: "Spring Boot", color: "#6DB33F" },
  { icon: FaReact, name: "React", color: "#61DAFB" },
  { icon: FaPython, name: "Python", color: "#FFD43B" },
  { icon: FaNodeJs, name: "Node.js", color: "#3C873A" },  
  { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  { icon: SiMongodb, name: "MongoDB", color: "#00ED64" },
  { icon: SiMysql, name: "MySQL", color: "#00758F" },
  { icon: SiExpress, name: "Express", color: "#ffffff" },
  { icon: SiBootstrap, name: "Bootstrap", color: "#7952B3" },
  { icon: SiTailwindcss, name: "Tailwind", color: "#38BDF8" },
  { icon: FaHtml5, name: "HTML5", color: "#E34F26" },
  { icon: FaCss3Alt, name: "CSS3", color: "#1572B6" },
  { icon: FaBrain, name: "Machine Learning", color: "#8B5CF6" },
{ icon: FaRobot, name: "Deep Learning", color: "#06B6D4" },
];

export default function Skills() {
  return (
    <section className="py-28 bg-[#050816]" id="skills">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-cyan-400">
            Technical Skills
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            My <span className="text-purple-400">Tech Stack</span>
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 place-items-center">

          {skills.map((skill) => (
            <SkillCard
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              color={skill.color}
            />
          ))}

        </div>

      </div>
    </section>
  );
}