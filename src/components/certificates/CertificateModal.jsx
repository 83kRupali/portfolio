import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const CertificateModal = ({ certificate, onClose }) => {
  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.7, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.7, y: 50 }}
            transition={{ duration: 0.35 }}
            className="bg-[#0F172A] rounded-3xl max-w-4xl w-full overflow-hidden border border-white/10 shadow-2xl"
          >
            <div className="flex justify-between items-center p-5 border-b border-white/10">
              <h2 className="text-2xl font-bold text-white">
                {certificate.title}
              </h2>

              <button
                onClick={onClose}
                className="text-white hover:text-red-400 transition"
              >
                <X size={30} />
              </button>
            </div>

            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full max-h-[600px] object-contain bg-white"
            />

            <div className="p-5">
              <p className="text-cyan-400">{certificate.issuer}</p>
              <p className="text-gray-400">{certificate.year}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;



