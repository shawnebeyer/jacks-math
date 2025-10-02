// src/utils/practiceProblems.ts

// A generic type for any problem on our worksheet
export interface PracticeProblem {
  id: string; // A unique ID for the key prop in React
  question: string;
  answer: number;
}

export interface ProblemSection {
  title: string;
  problems: PracticeProblem[];
}

// Helper to generate a random number within a range
const randomNumber = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Helper for addition/subtraction problems
const generateAddSub = (
  count: number,
  min: number,
  max: number
): PracticeProblem[] => {
  const problems: PracticeProblem[] = [];
  for (let i = 0; i < count; i++) {
    let num1 = randomNumber(min, max);
    let num2 = randomNumber(min, max);
    const operator = Math.random() > 0.5 ? "+" : "-";

    if (operator === "-" && num1 < num2) {
      // Swap to ensure a positive result, which is better for this age group
      [num1, num2] = [num2, num1];
    }

    const answer = operator === "+" ? num1 + num2 : num1 - num2;
    problems.push({
      id: `add-sub-${min}-${i}`,
      question: `${num1} ${operator} ${num2} = ?`,
      answer,
    });
  }
  return problems;
};

// Helper for expanded form problems
const generateExpandedForm = (
  count: number,
  min: number,
  max: number
): PracticeProblem[] => {
  const problems: PracticeProblem[] = [];
  for (let i = 0; i < count; i++) {
    const answer = randomNumber(min, max);
    const hundreds = Math.floor(answer / 100) * 100;
    const tens = Math.floor((answer % 100) / 10) * 10;
    const ones = answer % 10;

    const parts = [hundreds, tens, ones].filter((part) => part > 0);
    problems.push({
      id: `expanded-${min}-${i}`,
      question: `${parts.join(" + ")} = ?`,
      answer,
    });
  }
  return problems;
};

// Main function to generate the entire worksheet
export const generatePracticeSheet = (): ProblemSection[] => {
  return [
    {
      title: "Easy",
      problems: generateAddSub(5, 10, 99), // 2-digit numbers
    },
    {
      title: "Medium",
      problems: generateAddSub(5, 100, 9999), // 3 & 4-digit numbers
    },
    {
      title: "Hard",
      problems: generateAddSub(5, 10000, 9999999), // 5, 6, & 7-digit
    },
    {
      title: "Expanded Form",
      problems: generateExpandedForm(5, 50, 999),
    },
  ];
};
