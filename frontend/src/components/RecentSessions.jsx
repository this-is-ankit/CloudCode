import { Clock, Code2, Loader, Users } from "./icons/ModernIcons";
import { formatDistanceToNow } from "date-fns";

function RecentSessions({ sessions, isLoading }) {
  return (
    <section className="border border-base-300 bg-base-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-base-300">
        <h2 className="text-base font-bold text-base-content">Past Sessions</h2>
        <span className="text-xs font-mono text-base-content/60">{sessions.length} total</span>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="size-6 animate-spin text-primary" />
        </div>
      ) : sessions.length === 0 ? (
        <div className="px-5 py-10">
          <p className="text-sm font-medium text-base-content">No past sessions yet</p>
          <p className="text-xs text-base-content/70 mt-0.5">
            Completed sessions will appear here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-base-300">
          {sessions.map((session) => {
            const count = (session.participants?.length || 0) + 1;
            const isActive = session.status === "active";

            return (
              <div
                key={session._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="icon-box size-9 shrink-0">
                    <Code2 className="size-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-base-content">
                        {session.name || "Untitled Session"}
                      </span>
                      {isActive && <span className="badge badge-success badge-xs">Active</span>}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-base-content/70 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {formatDistanceToNow(new Date(session.createdAt), { addSuffix: true })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="size-3.5" />
                        {count} {count === 1 ? "participant" : "participants"}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono text-base-content/60">
                  {new Date(session.updatedAt).toLocaleDateString()}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default RecentSessions;
