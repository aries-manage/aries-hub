"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Checklist from "@/components/Checklist";
import StepTimeline from "@/components/StepTimeline";
import ClaudeGuide from "@/components/ClaudeGuide";
import CodexGuide from "@/components/CodexGuide";

export default function Home() {
  const [activeTab, setActiveTab] = useState("setup");

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "setup" && (
          <>
            <Hero />
            <Checklist />
            <StepTimeline />
          </>
        )}
        {activeTab === "claude" && <ClaudeGuide />}
        {activeTab === "codex" && <CodexGuide />}
      </div>
    </>
  );
}
