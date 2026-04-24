export default function Checklist() {
  const items = [
    "成功注册并登录 Aries",
    "至少创建一个 API Key",
    "CC Switch 已安装并可正常打开",
    "API Key 已导入到 CCS",
    "已经决定下一步要使用的工具",
  ];

  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4 text-[var(--color-text)]">
        📋 完成检查
      </h2>
      <div className="bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] p-6 shadow-sm">
        <p className="text-[var(--color-text-muted)] text-sm mb-4">
          按顺序完成以下事项：
        </p>
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-semibold">
                {i + 1}
              </span>
              <span className="text-[var(--color-text)]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
