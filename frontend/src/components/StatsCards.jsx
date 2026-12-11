function StatsCards({ activeSessionsCount, recentSessionsCount }) {
  return (
    <div className="flex flex-wrap items-center gap-6 border border-base-300 bg-base-200 px-5 py-3 rounded-xl">
      <div className="flex items-baseline gap-2.5">
        <span className="text-2xl font-bold font-mono text-primary">{activeSessionsCount}</span>
        <span className="text-sm text-base-content/75">Active Sessions</span>
      </div>

      <div className="h-5 w-px bg-base-300 hidden sm:block" />

      <div className="flex items-baseline gap-2.5">
        <span className="text-2xl font-bold font-mono text-base-content">
          {recentSessionsCount}
        </span>
        <span className="text-sm text-base-content/75">Past Sessions</span>
      </div>
    </div>
  );
}

export default StatsCards;
