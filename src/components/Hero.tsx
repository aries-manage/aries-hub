export default function Hero() {
  return (
    <section className="mb-10">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-white p-8 border border-indigo-100 shadow-sm">
        <h1 className="text-3xl font-bold mb-3 text-[var(--color-text)]">
          新手必读：5 分钟从零开始
        </h1>
        <p className="text-[var(--color-text-muted)] text-lg mb-6">
          第一次使用 Aries？跟着这条线走完，拿到可用 API Key，然后去用你喜欢的工具。
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
            👤 适合谁：第一次使用 Aries 的用户
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
            ⏱ 预计用时：5 分钟
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
            🎯 完成后：拿到可用 API Key + CC Switch 导入
          </span>
        </div>
      </div>
    </section>
  );
}
