import { useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  Award,
  Calendar,
  Building2,
  Eye,
} from "lucide-react";

import CertificateModal from "./CertificateModal";

const certificates = [

  {
    title: "Spring Boot 2.0 Essential Training",
    issuer: " LinkedIn Learning",
    year: "2026",
    image: "https://drive.google.com/file/d/14xbyE7SZzFWUCbDMRxt9EhNqOswJSyQE/view?usp=sharing",
  },
   {
    title: "AWS Academy Graduate",
    issuer: "IBM via Coursera",
    year: "2026",
    image: "https://drive.google.com/file/d/1EsEg27CeA8PAlZTa6nmXXhMJAPsas7j7/view?usp=sharing",
  },

  {
    title: "IBM Full Stack Software Developer",
    issuer: "IBM via Coursera",
    year: "2025",
    image: "https://media.licdn.com/dms/image/v2/D4D2DAQFoKhjDlYmcpQ/profile-treasury-image-shrink_1920_1920/B4DZpZsSpPH4Ac-/0/1762441376274?e=1783926000&v=beta&t=aK8WWadK98t9Thzj6wh_mwadCem4ZiJRTn4qJibI-sk",
  },


  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    year: "2025",
    image: "https://media.licdn.com/dms/image/v2/D4D2DAQE7Eh05S4kNPw/profile-treasury-image-shrink_1920_1920/B4DZqirT3bJMAc-/0/1763665854956?e=1783926000&v=beta&t=xU0nnt5erzg95EG3S_ocfrVsQuJrceDM6KiFvg7Mz7g",
  },
  {
    title: "Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2025",
    image: "https://media.licdn.com/dms/image/v2/D4D2DAQET2kniNjucSw/profile-treasury-image-shrink_1920_1920/B4DZqitoutGQAg-/0/1763666464713?e=1783926000&v=beta&t=pkgHoZ9w4wA-6AhjsH4KEJKg6vVF5Vs_KzNbsxmw_YU",
  },

    {
    title: "Java Programming",
    issuer: "Unstop",
    year: "2024",
    image: "https://media.licdn.com/dms/image/v2/D4D2DAQG3pxt1lhGsLQ/profile-treasury-image-shrink_8192_8192/B4DZa6WZlHGYAg-/0/1746883157289?e=1783926000&v=beta&t=j3iWlugEprggqHRVlYuyDBOqdPsI77TWFAfY6zWg9qE",
  },

   {
    title: "Node.js & MongoDB Development",
    issuer: "IBM via Coursera",
    year: "2024",
    image: "https://media.licdn.com/dms/image/v2/D562DAQHMJW1wYprL4Q/profile-treasury-image-shrink_8192_8192/B56Zl0_apTIAAg-/0/1758604406233?e=1783926000&v=beta&t=TxtWqd_zVhvgADImdnzbEwsB2gkJwsFsIJ4r-FoXJx4",
  },
   {
    title: "Python Programming",
    issuer: "Scaler",
    year: "2024",
    image: "https://media.licdn.com/dms/image/v2/D4D2DAQEKYHt8yyfr4w/profile-treasury-image-shrink_1280_1280/B4DZh.OSuuH8AQ-/0/1754464333703?e=1783929600&v=beta&t=zciK5c1L_cC7PPVkvmedV8RkXmBcSrjsAWmQrjv2pbA",
  },

];

const Certifications = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="certifications"
      className="py-28 bg-[#050816]"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-cyan-400">
            Achievements
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Certifications
          </h2>

        </div>

        <div className="space-y-6">

      

<div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

  {certificates.map((cert, index) => (

    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
    >
      <Tilt
        glareEnable
        glareMaxOpacity={0.15}
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
      >

        <div className="h-full rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 p-5 transition-all duration-300">

          {/* Icon */}

          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center mb-4">

            <Award className="text-white" size={22} />

          </div>

          {/* Title */}

          <h3 className="text-lg font-semibold text-white line-clamp-2">
            {cert.title}
          </h3>

          {/* Issuer */}

          <p className="text-gray-400 text-sm mt-2">
            {cert.issuer}
          </p>

          {/* Year */}

          <div className="flex items-center gap-2 mt-4 text-cyan-300 text-sm">

            <Calendar size={15} />

            {cert.year}

          </div>

          {/* Button */}

          <button
            onClick={() => setSelected(cert)}
            className="mt-6 w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-medium hover:scale-105 transition"
          >
            View Certificate
          </button>

        </div>

      </Tilt>
    </motion.div>

  ))}

</div>
        </div>

        <CertificateModal
          certificate={selected}
          onClose={() => setSelected(null)}
        />

      </div>
    </section>
  );
};

export default Certifications;



