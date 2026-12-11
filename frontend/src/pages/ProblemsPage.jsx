import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { PROBLEMS } from "../data/problems";
import { ChevronRightIcon } from "../components/icons/ModernIcons";
import { getDifficultyBadgeClass } from "../lib/utils";

function ProblemsPage() {
  const problems = Object.values(PROBLEMS);
  const easyCount = problems.filter((p) => p.difficulty === "Easy").length;
  const mediumCount = problems.filter((p) => p.difficulty === "Medium").length;
  const hardCount = problems.filter((p) => p.difficulty === "Hard").length;

  return (
    <div className="min-h-screen flex flex-col bg-base-100">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-base-300 pb-5">
          <div>
            <h1 className="text-3xl font-bold text-base-content">Practice Problems</h1>
            <p className="text-sm text-base-content/70 mt-1">
              Select a problem to open the code editor and test runner.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-base-content/75">Total: {problems.length}</span>
            <span className="text-success">Easy: {easyCount}</span>
            <span className="text-warning">Medium: {mediumCount}</span>
            <span className="text-error">Hard: {hardCount}</span>
          </div>
        </div>

        <div className="border border-base-300 bg-base-200 rounded-xl overflow-hidden divide-y divide-base-300">
          {problems.map((problem) => (
            <Link
              key={problem.id}
              to={`/problem/${problem.id}`}
              className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-base-300/40 transition-colors"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-semibold text-base-content truncate">
                    {problem.title}
                  </h2>
                  <span className={`badge badge-sm ${getDifficultyBadgeClass(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                </div>
                <p className="text-xs text-base-content/65 mt-0.5">{problem.category}</p>
                <p className="text-sm text-base-content/75 mt-1.5 line-clamp-1">
                  {problem.description.text}
                </p>
              </div>

              <div className="flex items-center gap-1 text-sm font-medium text-primary shrink-0">
                <span>Solve</span>
                <ChevronRightIcon className="size-4" />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProblemsPage;
