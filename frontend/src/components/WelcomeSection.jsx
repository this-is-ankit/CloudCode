import { useUser } from "@clerk/clerk-react";
import { ArrowRightIcon } from "./icons/ModernIcons";

function WelcomeSection({ onCreateSession }) {
  const { user } = useUser();

  return (
    <div className="border-b border-base-300 bg-base-100">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">
            Welcome back, <span className="text-primary">{user?.firstName || "there"}</span>
          </h1>
          <p className="text-sm text-base-content/70 mt-1">
            Create a room or rejoin an active coding session.
          </p>
        </div>

        <button onClick={onCreateSession} className="btn btn-primary gap-2 self-start sm:self-auto">
          <span>Create Session</span>
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

export default WelcomeSection;
