import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const SupportCard = () => {
  return (
    <motion.div
      className="bg-gradient-to-br from-accent to-orange-600 rounded-xl p-6 text-white shadow-elevated"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h3 className="text-lg font-bold mb-2">Need Assistance?</h3>
      <p className="text-sm text-white/80 mb-5">
        Our logistics experts are available 24/7 to help with your shipment inquiries.
      </p>
      <motion.button
        className="flex items-center gap-2 bg-white text-accent font-semibold px-5 py-2.5 rounded-lg text-sm w-full justify-center"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <MessageCircle className="w-4 h-4" />
        Chat with Support
      </motion.button>
    </motion.div>
  );
};
