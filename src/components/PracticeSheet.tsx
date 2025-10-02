// src/components/PracticeSheet.tsx
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { ProblemSection } from "@/utils/practiceProblems";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import ResultsOverlay from "./ResultsOverlay";

const WhiteboardCanvas = dynamic(() => import("@/components/Whiteboard"), {
  ssr: false,
});

interface PracticeSheetProps {
  sections: ProblemSection[];
  totalProblems: number;
}

interface Results {
  score: number;
  grade: string;
  status: "success" | "failure";
}

const PracticeSheet = ({ sections, totalProblems }: PracticeSheetProps) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Results | null>(null);

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const calculateGrade = (score: number) => {
    const percentage = (score / totalProblems) * 100;
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let score = 0;
    sections.forEach((section) => {
      section.problems.forEach((problem) => {
        const userAnswer = parseInt(answers[problem.id] || "", 10);
        if (userAnswer === problem.answer) {
          score++;
        }
      });
    });

    const grade = calculateGrade(score);
    setResults({
      score,
      grade,
      status: grade === "A" ? "success" : "failure",
    });
  };

  // --- THE FIX IS HERE ---
  const handleDismiss = () => {
    setResults(null); // Hide the overlay
    setAnswers({}); // Clear all the input fields
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative mt-8 rounded-2xl bg-white p-6 shadow-lg sm:p-8"
    >
      <AnimatePresence>
        {results && (
          <ResultsOverlay
            results={results}
            totalProblems={totalProblems}
            onDismiss={handleDismiss}
          />
        )}
      </AnimatePresence>

      {/* ... rest of the JSX is unchanged ... */}
      {sections.map((section) => (
        <div key={section.title} className="mb-10">
          <h2 className="mb-4 text-2xl font-bold capitalize text-sky-700">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {section.problems.map((p) => (
              <div key={p.id} className="flex items-center gap-4">
                <label
                  htmlFor={p.id}
                  className="w-1/2 flex-shrink-0 font-mono text-lg text-slate-700"
                >
                  {p.question.replace("?", "")}
                </label>
                <input
                  id={p.id}
                  type="number"
                  value={answers[p.id] || ""}
                  onChange={(e) => handleAnswerChange(p.id, e.target.value)}
                  className="w-1/2 rounded-md border-2 border-slate-300 p-2 text-center font-mono text-lg focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-8 border-t-2 border-slate-200 pt-8">
        <h2 className="mb-4 text-2xl font-bold text-sky-700">Scratchpad</h2>
        <WhiteboardCanvas />
      </div>

      <div className="mt-8 text-center">
        <button
          type="submit"
          className="rounded-lg bg-green-500 px-10 py-4 text-2xl font-bold text-white transition hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300 cursor-pointer"
        >
          Grade My Worksheet!
        </button>
      </div>
    </form>
  );
};

export default PracticeSheet;
