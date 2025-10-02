import { getDailyProblem } from "@/utils/getDailyProblem";
import ProblemCard from "@/components/problemCard";

export default function HomePage() {
  const problem = getDailyProblem();

  return <ProblemCard problem={problem} />;
}
