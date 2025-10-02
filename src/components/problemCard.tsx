"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { MathProblem } from "@/utils/getDailyProblem";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import FeedbackOverlay from "./FeedbackOverlay";

const WhiteboardCanvas = dynamic(() => import("@/components/Whiteboard"), {
  ssr: false,
});

interface ProblemCardProps {
  problem: MathProblem;
}

const ProblemCard = ({ problem }: ProblemCardProps) => {
  const [inputValue, setInputValue] = useState("");
  const [answerStatus, setAnswerStatus] = useState<
    "idle" | "correct" | "incorrect"
  >("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userAnswer = parseInt(inputValue, 10);
    setAnswerStatus(userAnswer === problem.answer ? "correct" : "incorrect");
    setInputValue("");
  };

  const handleDismiss = () => {
    setAnswerStatus("idle");
  };

  return (
    <div className="flex items-center p-12 flex-col">
      <div className="font-main flex-col items-center relative w-full max-w-md overflow-hidden rounded-2xl bg-gray-100 p-8 text-center shadow-lg">
        {answerStatus === "correct" && <Confetti recycle={false} />}

        <AnimatePresence>
          {answerStatus !== "idle" && (
            <FeedbackOverlay
              status={answerStatus}
              message={answerStatus === "correct" ? "Great Job!" : "Not Quite!"}
              onDismiss={handleDismiss}
            />
          )}
        </AnimatePresence>

        <h1 className="text-2xl font-bold text-slate-700">
          Todays Math Adventure!
        </h1>
        <p className="mt-2 text-slate-500">
          Show your work on the scratchpad below:
        </p>
        <div className="my-8 rounded-lg bg-sky-50 p-6">
          <p className="text-5xl font-bold text-slate-800 tracking-wider">
            {problem.problemString.replace("?", "")}
          </p>
        </div>
        <div className="mb-8">
          <WhiteboardCanvas />
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full rounded-lg border-2 border-slate-300 p-4 text-center text-3xl font-mono focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="?"
            autoFocus
          />
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-green-500 px-6 py-4 text-xl font-bold text-white transition hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300 disabled:bg-slate-300"
            disabled={!inputValue}
          >
            Check Answer
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProblemCard;
