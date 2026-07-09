
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
} from "lucide-react";

import ContactCard from "./ContactCard";
import SocialLinks from "./SocialLinks";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-28 bg-[#050816] overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/20 blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 blur-[150px]" />

      {/* Grid Pattern */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400">
            Contact
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Let's Build Something
            <span className="text-purple-400">
              {" "}Amazing
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            I'm always excited to collaborate on innovative
            projects, internships, freelance work, or simply
            discuss technology. Let's connect and create
            something impactful together.
          </p>
        </motion.div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-10">

              <div className="flex items-center gap-3 mb-6">

                <Sparkles className="text-cyan-400" />

                <h3 className="text-3xl font-bold text-white">
                  Get In Touch
                </h3>

              </div>

              <p className="text-gray-400 leading-8 mb-10">

                Whether you're looking for a Full Stack Developer,
                have a project idea, or just want to connect,
                feel free to reach out.

              </p>

              <div className="grid gap-6">

                <ContactCard
                  icon={Mail}
                  title="Email"
                  value="rupali.22310690@viit.ac.in"
                  href="mailto:rupali.22310690@viit.ac.in"
                  color="#7C3AED"
                />

                <ContactCard
                  icon={Phone}
                  title="Phone"
                  value="+91 9373080596"
                  href="tel:+919373080596"
                  color="#06B6D4"
                />

                <ContactCard
                  icon={MapPin}
                  title="Location"
                  value="Pune, Maharashtra"
                  href="#"
                  color="#F97316"
                />

              </div>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <SocialLinks />

          </motion.div>

        </div>

        {/* Footer */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .5 }}
          viewport={{ once: true }}
          className="mt-24 text-center border-t border-white/10 pt-10"
        >

          <h3 className="text-white text-2xl font-bold">
            Thanks for visiting!
          </h3>

          <p className="text-gray-400 mt-4">
            Designed & Developed by
            <span className="text-cyan-400 font-semibold">
              {" "}Rupali Ramteke
            </span>
          </p>

          <p className="text-gray-500 mt-2 text-sm">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;







