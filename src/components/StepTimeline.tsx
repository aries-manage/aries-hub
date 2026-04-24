import StepCard from "./StepCard";

const steps = [
  {
    step: 1,
    title: "注册账号并进入控制台",
    description: "第一次使用先完成注册。",
    instructions: [
      {
        text: "进入",
        link: {
          label: "注册页面",
          href: "https://ariesapi.com/register",
        },
        after: "，填写邮箱与密码后创建账号。",
      },
      {
        text: "如果你已经有账号，直接去",
        link: {
          label: "登录页面",
          href: "https://ariesapi.com/login",
        },
        after: "即可。",
      },
    ],
    doneFlag: "你已经能进入 Aries 控制台首页。",
    tip: "先完成账号创建或登录，这是后面所有步骤的入口。",
    image: undefined,
  },
  {
    step: 2,
    title: "创建一个 API Key",
    description: "登录后进入左侧的「API 密钥」页面，点击右上角「创建密钥」。",
    instructions: [],
    doneFlag: "页面里已经能看到一条新的密钥记录。",
    tip: "建议把名称写成你要连接的工具，例如 claude-vscode、codex-main，后面排查问题会轻松很多。",
    image: undefined,
  },
  {
    step: 3,
    title: "安装 CC Switch",
    description: "",
    instructions: [
      {
        text: "CC Switch（",
        link: {
          label: "GitHub",
          href: "https://github.com/farion1231/cc-switch",
        },
        after: "）是最推荐的新手入口，因为它能统一管理多个客户端，避免你手动改一堆配置文件。",
      },
      {
        text: "下载并安装 CC Switch",
        link: undefined,
        after: "",
      },
      {
        text: "第一次打开保持默认即可",
        link: undefined,
        after: "",
      },
      {
        text: "下一步会把刚创建的 Key 一键导进去",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "CC Switch 已安装并可正常打开。",
    tip: "推荐：先装 CCS，再去碰 Claude Code、Codex 或 CLI，会顺很多。",
    image: undefined,
  },
  {
    step: 4,
    title: "把 API Key 导入到 CCS",
    description: "",
    instructions: [
      {
        text: "回到 Aries 的「API 密钥」页面，在目标密钥右侧点击「导入到 CCS」。",
        link: undefined,
        after: "",
      },
      {
        text: "只要 CC Switch 已经安装并打开，配置会自动写入；这一步不需要你再复制地址、Token 或手动改文件。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "CC Switch 里已经出现 Aries 配置项。",
    tip: "导入完成后，你就可以在 CC Switch 里切换要使用的工具了——无论是 Codex CLI 还是 VSCode 插件。",
    image: "/img/step.png",
  },
];

export default function StepTimeline() {
  return (
    <section className="mb-10">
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
