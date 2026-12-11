import { Link, useLocation } from "react-router";
import { BookOpenIcon, Code2Icon, LayoutDashboardIcon } from "./icons/ModernIcons";
import { UserButton } from "@clerk/clerk-react";
import ThemeToggle from "./ThemeToggle";

function getPageTitle(pathname) {
  if (pathname.startsWith("/session/")) return "Live Session";
  if (pathname.startsWith("/problem/")) return "Problem Workspace";
  if (pathname === "/problems") return "Practice Problems";
  if (pathname === "/dashboard") return "Dashboard";
  return "Cloud Desk";
}

function Navbar() {
  const { pathname } = useLocation();
  const pageTitle = getPageTitle(pathname);

  return (
    <nav className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="icon-box size-9">
            <Code2Icon className="size-5 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-base-content">Cloud Desk</span>
            <span className="-mt-1 text-xs text-base-content/60">Code Together</span>
          </div>
        </Link>

        <h1 className="hidden text-base font-semibold text-base-content/80 lg:block">
          {pageTitle}
        </h1>

        <div className="flex items-center gap-1 md:gap-2">
          <Link
            to="/problems"
            className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
              pathname === "/problems"
                ? "bg-primary text-primary-content"
                : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
            }`}
          >
            <BookOpenIcon className="size-4" />
            <span className="hidden sm:inline">Problems</span>
          </Link>

          <Link
            to="/dashboard"
            className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
              pathname === "/dashboard"
                ? "bg-primary text-primary-content"
                : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
            }`}
          >
            <LayoutDashboardIcon className="size-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <div className="ml-1">
            <ThemeToggle />
          </div>

          <div className="ml-2">
            <UserButton />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
