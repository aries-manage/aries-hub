export default function Header({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
}) {
  const tabs = [
    { key: "setup", label: "🚀 准备工作" },
    { key: "claude", label: "🤖 Claude Code" },
    { key: "codex", label: "⚡ Codex" },
  ];

  return (
    <header className="bg-[var(--color-bg-card)] border-b border-[var(--color-border)] sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center text-white font-bold text-sm shadow-md">
              A
            </div>
            <div>
              <span className="text-lg font-bold text-[var(--color-text)]">
                Aries
              </span>
              <span className="text-xs text-[var(--color-text-muted)] ml-2">
                快速上手指南
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-1 p-1 bg-[var(--color-tab-inactive-bg)] rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                activeTab === tab.key
                  ? "bg-[var(--color-tab-active-bg)] text-[var(--color-tab-active-text)] shadow-md"
                  : "text-[var(--color-tab-inactive-text)] hover:text-[var(--color-text)] hover:bg-white/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
