"use client";

import { motion } from "framer-motion";

/**
 * Loading spinner component for page transitions
 * @fileoverview Simple, elegant loading indicator for improved UX
 * @returns {JSX.Element} The loading spinner component
 */
export default function LoadingSpinner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200 dark:bg-slate-700">
      <motion.div
        className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{
          duration: 0.3,
          ease: "easeOut"
        }}
      />
    </div>
  );
} 