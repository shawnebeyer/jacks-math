// src/components/ResultsOverlay.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

interface Results {
  score: number;
  grade: string;
  status: "success" | "failure";
}

interface ResultsOverlayProps {
  results: Results;
  totalProblems: number;
  onDismiss: () => void;
}

const ResultsOverlay = ({
  results,
  totalProblems,
  onDismiss,
}: ResultsOverlayProps) => {
  const { score, grade, status } = results;
  const isSuccess = status === "success";

  return (
    <motion.div
      className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {isSuccess && <Confetti recycle={false} numberOfPieces={300} />}
      <motion.div
        className="flex flex-col items-center text-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Image
          src={isSuccess ? "/images/face2.png" : "/images/face1.png"}
          alt={status}
          width={150}
          height={150}
        />
        <p
          className={`mt-4 text-9xl font-bold ${
            isSuccess ? "text-blue-400" : "text-red-400"
          }`}
        >
          {grade}
        </p>
        <p className="text-2xl text-slate-600">
          You scored {score} / {totalProblems}
        </p>
        <button
          onClick={onDismiss}
          type="button"
          className="mt-6 w-40 rounded-lg bg-sky-500 px-6 py-3 text-xl font-bold text-white transition hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-300"
        >
          {isSuccess ? "Play Again!" : "Try Again"}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ResultsOverlay;
