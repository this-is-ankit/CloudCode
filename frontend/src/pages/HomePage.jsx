import { Link } from "react-router";
import { ArrowRightIcon, Code2Icon } from "../components/icons/ModernIcons";
import { SignInButton } from "@clerk/clerk-react";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";

const CAPABILITIES = [
  {
    title: "Live Code Editor",
    detail: "Real-time syntax-highlighted workspace with multi-language execution.",
  },
  {
    title: "Video & Session Chat",
    detail: "Built-in peer video calls and room messaging without switching tabs.",
  },
  {
    title: "Whiteboard & Quizzes",
    detail: "Shared Excalidraw canvas and live timed quizzes for interviews or study.",
  },
];

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-base-100">
      <nav className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="icon-box size-9">
              <Code2Icon className="size-5 text-primary" />
            </div>
            <span className="font-bold text-lg text-base-content">Cloud Desk</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <SignInButton mode="modal">
              <button className="btn btn-primary btn-sm gap-2">
                <span>Sign In</span>
                <ArrowRightIcon className="size-4" />
              </button>
            </SignInButton>
          </div>
        </div>
      </nav>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-base-content">
              Collaborative coding interviews,{" "}
              <span className="text-primary">without the clutter.</span>
            </h1>

            <p className="text-base text-base-content/75 leading-relaxed max-w-lg">
              Run pair-programming sessions with a shared code editor, live video, whiteboard, and
              built-in problem sets in one focused workspace.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <SignInButton mode="modal">
                <button className="btn btn-primary gap-2">
                  <span>Start Session</span>
                  <ArrowRightIcon className="size-4" />
                </button>
              </SignInButton>
              <Link to="/problems" className="btn btn-outline">
                Browse Problems
              </Link>
            </div>

            <div className="pt-6 border-t border-base-300 divide-y divide-base-300">
              {CAPABILITIES.map((item) => (
                <div key={item.title} className="py-3 first:pt-0 last:pb-0">
                  <h2 className="text-sm font-semibold text-base-content">{item.title}</h2>
                  <p className="text-sm text-base-content/70 mt-0.5">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-base-300 bg-base-200 p-2 rounded-xl">
              <img
                src="/hero.png"
                alt="Cloud Desk collaborative coding workspace"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
