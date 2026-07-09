import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Smart Contact Manager",
    description:
      "A secure full-stack contact management platform with authentication, JWT authorization, Spring Security, CRUD operations, and responsive dashboard.",

    image: "https://tse2.mm.bing.net/th/id/OIP.WQ-hd0a0h6gsqLLnjNgL7QHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",

    tech: [
      "React",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "JWT",
      "MySQL",
    ],

    github: "https://github.com/83kRupali/SmartContactManager",

    demo: "",

    type: "Full Stack",

    color: "from-cyan-500 to-blue-600",
  },

  {
    title: "AI Student Engagement Detection",

    description:
      "Deep learning application that detects student engagement from facial expressions using CNN, TensorFlow, OpenCV and MobileNetV2.",

    image: "https://tse3.mm.bing.net/th/id/OIP.Ar8fULs8WYBTTsW-5JlPhQHaEH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",

    tech: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "CNN",
      "MobileNetV2",
    ],

    github: "https://github.com/83kRupali/Facial-Emotion-Recognition",

    demo: "",

    type: "AI / Deep Learning",

    color: "from-purple-500 to-pink-500",
  },

  {
    title: "E-Commerce Application",

    description:
      "Complete e-commerce platform featuring authentication, shopping cart, Cashfree payment integration, admin dashboard and Firebase.",

    image: "https://merchexenterprise.com/wp-content/uploads/2023/06/E-Commerce-Page-top-image.jpg",

    tech: [
      "React",
      "Redux",
      "Node",
      "Express",
      "Firebase",
      "Cashfree",
    ],

    github: "https://github.com/83kRupali/ECom",

    demo: "",

    type: "Full Stack",

    color: "from-orange-500 to-red-500",
  },

  {
    title: "Bank Management System",

    description:
      "Desktop banking application for account creation, deposits, withdrawals, transactions and balance inquiry using Java Swing.",

    image: "https://cdn.slidesharecdn.com/ss_thumbnails/bankmanagementsystem-230205085234-1196de84-thumbnail.jpg?width=640&height=640&fit=bounds",

    tech: [
      "Java",
      "Swing",
      "AWT",
      "MySQL",
    ],

    github:
      "https://github.com/83kRupali/JavaProject/tree/main/BankManagementSystemProject",

    demo: "",

    type: "Desktop",

    color: "from-green-500 to-cyan-500",
  },

  {
    title: "Employee Tracker",

    description:
      "Employee Management System with secure authentication, CRUD operations and REST APIs built using the MERN stack.",

    image: "https://desktrack.timentask.com/blog/wp-content/uploads/2022/07/b-1-740x430-2.jpeg",

    tech: [
      "React",
      "Node",
      "Express",
      "MongoDB",
    ],

    github:
      "https://github.com/83kRupali/Prodigy_Info_Tech/tree/main/PRODIGY_FS_2",

    demo: "",

    type: "MERN",

    color: "from-indigo-500 to-purple-600",
  },

  {
    title: "WanderLust",

    description:
      "Airbnb-inspired property rental platform featuring JWT authentication, Cloudinary image uploads and complete listing management.",

    image: "https://th.bing.com/th/id/OIP.h0bOHWCYrpy6YN8xyqTMTQHaE7?w=202&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",

    tech: [
      "Node",
      "Express",
      "MongoDB",
      "Cloudinary",
    ],

    github: "https://github.com/83kRupali/PROJECT",

    demo: "",

    type: "MERN",

    color: "from-pink-500 to-orange-500",
  },

  {
    title: "Weather Application",

    description:
      "Responsive weather application using OpenWeather API with real-time weather updates and modern UI.",

    image: "https://th.bing.com/th/id/OIP.W81pUm4Cky36gAu4f7poQgHaFj?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "API",
    ],

    github: "https://github.com/83kRupali/HTML-CSS_Project",

    demo: "",

    type: "Frontend",

    color: "from-cyan-500 to-sky-600",
  },

  {
    title: "Sorting Visualizer",

    description:
      "Interactive visualization tool demonstrating Bubble, Merge, Quick, Heap and Selection Sort with animation controls.",

    image: "https://i.postimg.cc/3NfShTwf/Sorting-Visualizer.png",

    tech: [
      "Java",
      "Spring Boot",
      "JavaScript",
      "HTML",
    ],

    github:
      "https://github.com/83kRupali/JavaProject/tree/main/sort",

    demo: "",

    type: "Visualizer",

    color: "from-yellow-500 to-orange-500",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-28 bg-[#050816] overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -left-40 top-40 w-96 h-96 rounded-full bg-purple-600/20 blur-[160px]" />

      <div className="absolute -right-32 bottom-20 w-96 h-96 rounded-full bg-cyan-500/20 blur-[160px]" />

      {/* Grid */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .8,
          }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400">
            Portfolio
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Featured
            <span className="text-purple-400">
              {" "}Projects
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto text-lg">
            A collection of projects demonstrating my
            Full Stack Development, AI, Java,
            and problem-solving skills.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {projects.map((project, index) => (

            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;