"use client";

import { useState } from "react";
import StepCard from "./StepCard";

const pluginSteps = [
  {
    step: 1,
    title: "先在 VS Code 中安装 Claude Code 插件",
    description: "",
    instructions: [
      {
        text: "打开 VS Code 后，先进入任意项目文件夹，再打开左侧「扩展」面板并搜索「Claude Code」。",
        link: undefined,
        after: "",
      },
      {
        text: "很多用户看不到按钮，不是插件问题，而是因为还没有打开项目工作区。",
        link: undefined,
        after: "",
      },
      {
        text: "如果你是纯服务器环境，没有图形界面，才建议直接跳到 CLI / 服务器。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "Claude Code 插件已安装。",
    tip: "先打开项目，再搜索并安装官方插件，成功率最高。",
    image: "/img/claude-step1.png",
  },
  {
    step: 2,
    title: "在 CC Switch 里确认 Claude 已切到 Aries",
    description: "完成快速开始后，API Key 已经通过「导入到 CCS」写进 CC Switch。",
    instructions: [
      {
        text: "这时打开 CC Switch，切到「Claude / Claude Code」，确认当前使用的是 Aries 对应配置。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "CC Switch 中 Claude 配置已就绪。",
    tip: "这里不需要再手动改插件里的连接参数，后面都以 CCS 当前生效的配置为准。",
    image: undefined,
  },
  {
    step: 3,
    title: "重新打开 VS Code，再进入 Claude Code",
    description: "",
    instructions: [
      {
        text: "如果你刚导入或切换过配置，先把 VS Code 关掉再重新打开一次。",
        link: undefined,
        after: "",
      },
      {
        text: "进入任意项目后，点击左侧 Claude Code 图标即可进入会话；如果图标没有立即出现，优先确认你已经打开了项目工作区。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "插件可以在侧边栏正常出现。",
    tip: "如果你刚导入或切换过配置，先把 VS Code 关掉再重新打开一次。",
    image: undefined,
  },
  {
    step: 4,
    title: "发一个短请求做首次验证",
    description: "进入 Claude Code 后，先发一个最简单的请求试跑：",
    instructions: [],
    doneFlag: "你能在 IDE 中看到正常回复，同时 Aries 后台出现新的调用记录。",
    tip: "第一次请求成功后，再回到 Aries 的使用记录确认是否已经产生新调用。",
    image: undefined,
  },
];

const cliSteps = [
  {
    step: 1,
    title: "安装官方 Claude Code",
    description: "服务器环境不建议折腾图形界面，直接装官方 Claude Code 就好。",
    instructions: [
      {
        text: "推荐优先安装官方包，后面插件和 CLI 都更稳定。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "Claude Code 已安装，终端运行 claude --version 能输出版本号。",
    tip: "推荐优先安装官方包，后面插件和 CLI 都更稳定。",
    image: undefined,
    codeOptions: [
      {
        label: "npm",
        code: "npm install -g @anthropic-ai/claude-code",
      },
      {
        label: "PowerShell",
        code: 'irm https://claude.ai/install.ps1 | iex\nclaude --version',
      },
    ],
  },
  {
    step: 2,
    title: "在 CC Switch 里确认 Claude 已切到 Aries",
    description: "完成快速开始后，API Key 已经通过「导入到 CCS」写进 CC Switch。",
    instructions: [
      {
        text: "这时打开 CC Switch，切到「Claude / Claude Code」，确认当前使用的是 Aries 对应配置。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "CC Switch 中 Claude 配置已就绪。",
    tip: "这里不需要再手动改本地配置文件，后面都以 CCS 当前生效的配置为准。",
    image: undefined,
  },
  {
    step: 3,
    title: "重新打开终端，再启动 Claude",
    description: "",
    instructions: [
      {
        text: "如果你刚导入或切换过配置，先关闭当前终端，再重新打开一次。",
        link: undefined,
        after: "",
      },
      {
        text: "这样可以避免旧会话还在使用切换前的配置。进入项目目录后，直接运行 claude 即可。",
        link: undefined,
        after: "",
      },
    ],
    doneFlag: "重新打开终端后可以正常启动 Claude。",
    tip: "关闭当前终端再重新打开，确保加载最新配置。",
    image: undefined,
  },
  {
    step: 4,
    title: "发起第一次终端请求",
    description: "基础验证通过后，直接跑一条最短命令：",
    instructions: [],
    doneFlag: "终端能正常返回内容，且 Aries 后台已经能看到新的调用记录。",
    tip: "如果这条命令能返回正常内容，再回到 Aries 后台确认是否已经产生新请求记录。",
    image: undefined,
  },
];

export default function ClaudeGuide() {
  const [subTab, setSubTab] = useState<"plugin" | "cli">("plugin");

  return (
    <section className="mb-10">
      <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-white p-8 border border-purple-100 shadow-sm mb-6">
        <h1 className="text-3xl font-bold mb-3 text-[var(--color-text)]">
          Claude Code
        </h1>
        <p className="text-[var(--color-text-muted)] text-lg">
          通过 Aries 中转站使用 Claude Code，支持 VS Code 插件和终端 CLI 两种方式。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <button
          onClick={() => setSubTab("plugin")}
          className={`px-5 py-4 text-sm font-medium rounded-xl transition-all cursor-pointer border text-left ${
            subTab === "plugin"
              ? "bg-[var(--color-tab-active-bg)] text-[var(--color-tab-active-text)] border-transparent shadow-lg"
              : "bg-[var(--color-bg-card)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/30"
          }`}
        >
          <div className="text-base font-semibold mb-1">🧩 插件</div>
          <div className={`text-xs ${subTab === "plugin" ? "text-white/70" : "text-[var(--color-text-muted)]"}`}>
            在 VS Code 中使用 Claude Code
          </div>
        </button>
        <button
          onClick={() => setSubTab("cli")}
          className={`px-5 py-4 text-sm font-medium rounded-xl transition-all cursor-pointer border text-left ${
            subTab === "cli"
              ? "bg-[var(--color-tab-active-bg)] text-[var(--color-tab-active-text)] border-transparent shadow-lg"
              : "bg-[var(--color-bg-card)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]/30"
          }`}
        >
          <div className="text-base font-semibold mb-1">💻 CLI / 服务器</div>
          <div className={`text-xs ${subTab === "cli" ? "text-white/70" : "text-[var(--color-text-muted)]"}`}>
            在终端中使用 Claude Code
          </div>
        </button>
      </div>

      {subTab === "plugin" && (
        <>
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
                👤 适合谁：希望在 IDE 内使用 Claude Code 的开发者
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
                🎯 完成后：在 VS Code 中正常打开 Claude Code，并完成第一次请求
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
                  "本机已安装 VS Code 或兼容分支",
                  "Claude Code 插件已安装",
                  "CC Switch 中 Claude 配置已就绪",
                  "插件可以在侧边栏正常出现",
                  "能看到一条新的 Aries 请求记录",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-semibold">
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
            {pluginSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {index < pluginSteps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-[var(--color-step-line)]" />
                )}
                <StepCard {...step} />
              </div>
            ))}
          </div>
        </>
      )}

      {subTab === "cli" && (
        <>
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
                👤 适合谁：终端用户、远程开发用户、偏好命令行的用户
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] shadow-xs">
                🎯 完成后：通过 CCS 管理 Claude CLI 配置，并在终端成功发起请求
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
                  "已经安装官方 Claude Code",
                  "CC Switch 中 Claude 配置已就绪",
                  "重新打开终端后可以正常启动 Claude",
                  "终端里能发起首次请求",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-semibold">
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
            {cliSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {index < cliSteps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-[var(--color-step-line)]" />
                )}
                <StepCard {...step} />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
