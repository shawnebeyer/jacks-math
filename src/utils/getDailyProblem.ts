import seedrandom from "seedrandom";

export interface MathProblem {
  num1: number;
  num2: number;
  operator: "+";
  answer: number;
  problemString: string;
}

export const getDailyProblem = (): MathProblem => {
  const date = new Date();
  const seed = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

  const rng = seedrandom(seed);

  const min = 10;
  const max = 99;
  const num1 = Math.floor(rng() * (max - min + 1)) + min;
  const num2 = Math.floor(rng() * (max - min + 1)) + min;

  const operator = "+";
  const answer = num1 + num2;

  return {
    num1,
    num2,
    operator,
    answer,
    problemString: `${num1} ${operator} ${num2} = ?`,
  };
};
