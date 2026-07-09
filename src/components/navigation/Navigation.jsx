

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navigation = () => {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    "hero",
    "experience",
    "projects",
    "skills",
    "education",
    "certifications",
    "contact",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((id) =>
        document.getElementById(id)
      );

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });

    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#050816]/80 border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollTo("home")}
            className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            83k.R
          </motion.button>

          {/* Desktop */}

          <div className="hidden lg:flex items-center gap-2">

            {navItems.map((item) => (

              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`relative px-5 py-2 rounded-full transition-all capitalize ${
                  active === item
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item}

                {active === item && (

                  <motion.div
                    layoutId="active"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 -z-10"
                  />

                )}

              </button>

            ))}

          </div>

          {/* Mobile */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white"
          >
            {mobileOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="lg:hidden overflow-hidden backdrop-blur-xl bg-[#050816]/95 border-t border-white/10"
          >

            <div className="flex flex-col p-6 gap-4">

              {navItems.map((item) => (

                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`capitalize text-left px-5 py-3 rounded-xl transition ${
                    active === item
                      ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
                      : "text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>
  );
};

export default Navigation;





