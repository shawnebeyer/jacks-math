// src/components/FeedbackOverlay.tsx

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface FeedbackOverlayProps {
  status: "correct" | "incorrect";
  message: string;
  onDismiss: () => void;
}

const feedbackConfig = {
  correct: {
    image: "/images/face2.png",
    buttonText: "Awesome!",
    buttonClass: "bg-green-500 hover:bg-green-600 focus:ring-green-300",
  },
  incorrect: {
    image: "/images/face1.png",
    buttonText: "Try Again",
    buttonClass: "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-300",
  },
};

const FeedbackOverlay = ({
  status,
  message,
  onDismiss,
}: FeedbackOverlayProps) => {
  const config = feedbackConfig[status];

  return (
    <motion.div
      // This div is the semi-transparent background
      className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        // This div is the content that scales in
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
      >
        <Image src={config.image} alt={status} width={150} height={150} />
        <p className="mt-4 text-2xl font-bold text-slate-700">{message}</p>
        <button
          onClick={onDismiss}
          className={`mt-6 w-40 rounded-lg px-6 py-3 text-xl font-bold text-white transition focus:outline-none focus:ring-4 ${config.buttonClass}`}
        >
          {config.buttonText}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default FeedbackOverlay;
