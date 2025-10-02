// src/app/practice/page.tsx
import { generatePracticeSheet } from "@/utils/practiceProblems";
import PracticeSheet from "@/components/PracticeSheet";

export default function PracticePage() {
  // Problems are generated on the server!
  const sections = generatePracticeSheet();
  const totalProblems = sections.reduce(
    (sum, section) => sum + section.problems.length,
    0
  );

  return (
    <main className="flex min-h-screen flex-col items-center bg-sky-100 p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-center text-4xl font-bold text-slate-800">
          Practice Worksheet
        </h1>
        <PracticeSheet sections={sections} totalProblems={totalProblems} />
      </div>
    </main>
  );
}
