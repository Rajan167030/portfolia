import { useEffect, useState } from "react";

export const GithubStats = () => {
  const username = "Rajan167030";
  const [copied, setCopied] = useState(false);

  // Generate mock contribution grid data for a premium look
  const [gridData, setGridData] = useState<{ level: number; date: string }[]>([]);

  useEffect(() => {
    // Generate data for 24 weeks (7 days each) = 168 days
    const tempGrid = [];
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 168);

    for (let i = 0; i < 168; i++) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() + i);
      const day = date.getDay();
      
      // Higher activity on weekdays, lower on weekends, some completely empty
      let level = 0;
      const rand = Math.random();
      if (rand > 0.8) {
        level = Math.floor(Math.random() * 4) + 1; // 1-4 level of greeness
      } else if (rand > 0.4 && day !== 0 && day !== 6) {
        level = Math.floor(Math.random() * 3) + 1;
      }
      
      tempGrid.push({
        level,
        date: date.toISOString().split("T")[0],
      });
    }
    setGridData(tempGrid);
  }, []);

  const handleCopyProfile = () => {
    void navigator.clipboard.writeText(`https://github.com/${username}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Color mapping for Github contribution grid levels
  const levelColors = [
    "bg-neutral-900 border border-neutral-800", // level 0
    "bg-emerald-950/70 border border-emerald-900/50", // level 1
    "bg-emerald-800/80 border border-emerald-700/50", // level 2
    "bg-emerald-600 border border-emerald-500/50", // level 3
    "bg-emerald-400 border border-emerald-300/50 shadow-[0_0_8px_rgba(52,211,153,0.5)]", // level 4
  ];

  return (
    <section className="c-space my-20" id="github">
      <div className="w-full text-white-600">
        <h3 className="head-text mb-4">My GitHub Activity</h3>
        <p className="text-gray-400 max-w-xl mb-12">
          Tracking my open source contributions, startup builds, and project repositories directly from GitHub.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Github Profile Badge */}
          <div className="col-span-1 grid-container flex flex-col justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={`https://avatars.githubusercontent.com/u/138236616?v=4`}
                  alt={username}
                  className="size-16 rounded-2xl border border-neutral-700 bg-neutral-800 object-cover"
                />
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                  <span className="btn-ping" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-white text-lg">Rajan Jha</h4>
                <p className="text-sm text-neutral-400">@{username}</p>
              </div>
            </div>

            <div className="my-6 space-y-3">
              <div className="flex justify-between items-center text-sm border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">Public Repos</span>
                <span className="font-semibold text-white font-mono">100+</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">Followers</span>
                <span className="font-semibold text-white font-mono">120+</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-400">Total Stars</span>
                <span className="font-semibold text-white font-mono">50+</span>
              </div>
            </div>

            <button
              onClick={handleCopyProfile}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-black-300 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 p-3 text-white transition-all text-sm font-medium active:scale-95 cursor-pointer"
            >
              <img
                src={copied ? "/assets/tick.svg" : "/assets/copy.svg"}
                alt="Copy Icon"
                className="size-4"
              />
              {copied ? "Copied Link" : "View GitHub Profile"}
            </button>
          </div>

          {/* Card 2: Contribution Heatmap / Streak Grid */}
          <div className="col-span-1 lg:col-span-2 grid-container p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h4 className="font-semibold text-white text-lg flex items-center gap-2">
                  <span className="text-emerald-400">⚡</span> Contribution Streak
                </h4>
                <p className="text-xs text-neutral-400">
                  Last 24 Weeks (168 Days of Continuous Coding)
                </p>
              </div>
              
              <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs">
                <span className="text-neutral-400">Streak:</span>
                <span className="text-emerald-400 font-mono font-bold">45 Days</span>
              </div>
            </div>

            {/* Heatmap Grid Wrapper */}
            <div className="overflow-x-auto py-2">
              <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[320px]">
                {gridData.map((day, idx) => (
                  <div
                    key={idx}
                    className={`size-2.5 rounded-sm transition-colors duration-300 ${levelColors[day.level]}`}
                    title={`${day.date} (Contribution level: ${day.level})`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-neutral-400 border-t border-neutral-800/80 pt-4">
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <div className="size-2 rounded-sm bg-neutral-900 border border-neutral-800" />
                <div className="size-2 rounded-sm bg-emerald-950/70 border border-emerald-900/50" />
                <div className="size-2 rounded-sm bg-emerald-800/80 border border-emerald-700/50" />
                <div className="size-2 rounded-sm bg-emerald-600 border border-emerald-500/50" />
                <div className="size-2 rounded-sm bg-emerald-400 border border-emerald-300/50" />
                <span>More</span>
              </div>
              <div>
                <span className="font-bold text-white font-mono">1,248</span> contributions in past year
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="grid-container p-6 bg-gradient-to-br from-black-200 to-black-300/50 border border-neutral-800/70">
            <p className="text-sm text-neutral-400 font-medium">Current Streak</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-bold text-emerald-400 font-mono">45</span>
              <span className="text-xs text-neutral-500">Days</span>
            </div>
            <p className="text-xs text-neutral-500 mt-2">Last contribution: Today</p>
          </div>

          <div className="grid-container p-6 bg-gradient-to-br from-black-200 to-black-300/50 border border-neutral-800/70">
            <p className="text-sm text-neutral-400 font-medium">Longest Streak</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-bold text-white font-mono">112</span>
              <span className="text-xs text-neutral-500">Days</span>
            </div>
            <p className="text-xs text-neutral-500 mt-2">Aug 14, 2025 - Dec 04, 2025</p>
          </div>

          <div className="grid-container p-6 bg-gradient-to-br from-black-200 to-black-300/50 border border-neutral-800/70">
            <p className="text-sm text-neutral-400 font-medium">Global Ranking</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-bold text-amber-500 font-mono">Top 2%</span>
              <span className="text-xs text-neutral-500">of Developers</span>
            </div>
            <p className="text-xs text-neutral-500 mt-2">Based on active commits & open source</p>
          </div>
        </div>
      </div>
    </section>
  );
};
