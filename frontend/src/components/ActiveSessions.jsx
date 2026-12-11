import { ArrowRightIcon, Code2Icon, CrownIcon, LoaderIcon, UsersIcon } from "./icons/ModernIcons";
import { Link } from "react-router";
import { formatLanguageName } from "../lib/utils";

function ActiveSessions({ sessions, isLoading, isUserInSession, onCreateSession }) {
  return (
    <section className="border border-base-300 bg-base-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-base-300">
        <h2 className="text-base font-bold text-base-content">Live Sessions</h2>
        <div className="flex items-center gap-2 text-xs font-medium text-success">
          <span className="size-2 rounded-full bg-success" />
          <span>{sessions.length} active</span>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <LoaderIcon className="size-6 animate-spin text-primary" />
        </div>
      ) : sessions.length === 0 ? (
        <div className="px-5 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-base-content">No active sessions right now</p>
            <p className="text-xs text-base-content/70 mt-0.5">
              Start a room to collaborate with video, code, and whiteboard.
            </p>
          </div>
          {onCreateSession && (
            <button onClick={onCreateSession} className="btn btn-primary btn-sm self-start">
              Create Session
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-base-300">
          {sessions.map((session) => {
            const count = session.participants?.length || 0;
            const isJoined = isUserInSession(session);
            const isFull = count >= session.maxParticipants && !isJoined;
            const actionLabel = isJoined ? "Rejoin" : "Join";

            return (
              <div
                key={session._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 hover:bg-base-300/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="icon-box size-10 shrink-0">
                    <Code2Icon className="size-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-base-content truncate">
                        {session.name || formatLanguageName(session.language)}
                      </span>
                      <span className={`badge badge-xs ${isFull ? "badge-error" : "badge-success"}`}>
                        {isFull ? "Full" : "Open"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-base-content/70 mt-1">
                      <span className="flex items-center gap-1">
                        <CrownIcon className="size-3.5" />
                        {session.host?.name || "Host"}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <UsersIcon className="size-3.5" />
                        {count + 1}/{session.maxParticipants + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {isFull ? (
                  <button className="btn btn-disabled btn-sm" disabled>
                    Full
                  </button>
                ) : (
                  <Link to={`/session/${session._id}`} className="btn btn-primary btn-sm gap-1.5">
                    <span>{actionLabel}</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ActiveSessions;
