import StepCard from "./StepCard";

const steps = [
  {
    step: 1,
    title: "安装 Codex 插件",
    description: "",
    instructions: [
      {
        text: "打开 VS Code，先进入任意项目目录，然后打开左侧「扩展」面板，搜索 Codex 并安装官方插件。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "Codex 插件已安装。",
    tip: "第一次接入时，不要在空白欢迎页里配置，直接进入项目工作区更稳。先装官方插件，再做登录和模型配置。",
    image: undefined,
  },
  {
    step: 2,
    title: "如果之前登录过官方，先退出旧登录",
    description: "如果你之前已经在 Codex 里登录过官方账号，或者接入过其他平台，请先退出。",
    instructions: [],
    doneFlag: "旧的官方登录已退出。",
    tip: "否则很容易出现「明明改了配置，但请求还是没走 Aries」的情况。先清掉旧登录，再重新接入，避免新旧配置混在一起。",
    image: undefined,
  },
  {
    step: 3,
    title: "在 CC Switch 里切到 Codex 配置",
    description: "",
    instructions: [
      {
        text: "打开 CC Switch，切到顶部的 Codex，找到 Aries 条目后进入配置。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "CC Switch 中的 Codex 配置已切换到 Aries。",
    tip: "你不需要在插件里手填一堆地址、Token 和兼容参数。完成这一步后，Codex 会读取 CCS 写入的目标配置。",
    image: undefined,
  },
  {
    step: 4,
    title: "模型列表没刷出来时，直接手填模型名",
    description: "如果插件界面里暂时没有显示可用模型，直接手动输入模型名即可使用。",
    instructions: [],
    doneFlag: "模型名称已填入。",
    tip: "模型列表更新慢不影响真实调用，能否正常请求主要取决于连接是否走通。看不到模型并不等于不能用，手动填写通常就够了。",
    image: undefined,
  },
  {
    step: 5,
    title: "发一次最短请求做验证",
    description: "",
    instructions: [
      {
        text: "打开任意项目，发一句简单请求：hi",
        link: undefined,
        after: "",
      },
      {
        text: "回到 Aries 后台，确认是否出现新调用",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "Codex 面板能正常返回内容，且 Aries 后台出现对应请求记录。",
    tip: "如果页面里有回复，但后台没有记录，优先回头检查旧登录有没有退出。",
    image: undefined,
  },
];

export default function CodexGuide() {
  return (
    <section className="mb-10">
      <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white p-8 border border-emerald-100 shadow-sm mb-6">
        <h1 className="text-3xl font-bold mb-3 text-[var(--color-text)]">
          Codex
        </h1>
        <p className="text-[var(--color-text-muted)] text-lg">
          适合已经习惯 VS Code，希望直接在侧边栏里使用 OpenAI 官方 Codex 的用户。
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
            👤 适合谁：想在 VS Code 中使用 Codex 的用户
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
            🎯 完成后：通过 CCS 接入 Codex，并能调用到目标模型
          </span>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-[var(--color-text)]">
          📋 完成检查
        </h2>
        <div className="bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] p-6 shadow-sm">
          <p className="text-[var(--color-text-muted)] text-sm mb-4">
            按顺序完成以下事项：
          </p>
          <ul className="space-y-3">
            {[
              "已经完成快速开始",
              "Codex 插件已安装",
              "旧的官方登录已退出",
              "CC Switch 中的 Codex 配置已切换到 Aries",
              "第一次请求已经成功返回",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-semibold">
                  {i + 1}
                </span>
                <span className="text-[var(--color-text)]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-6 text-[var(--color-text)]">
        🚀 开始操作
      </h2>
      <div className="relative">
        {steps.map((step, index) => (
          <div key={step.step} className="relative">
            {index < steps.length - 1 && (
              <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-[var(--color-step-line)]" />
            )}
            <StepCard {...step} />
          </div>
        ))}
      </div>
    </section>
  );
}
