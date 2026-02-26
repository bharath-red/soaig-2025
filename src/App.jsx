import { useState } from "react";
import RadarExplorer from "./components/RadarExplorer";
import PredictionTracker from "./components/PredictionTracker";

const TABS = [
  {
    id: "radar",
    label: "Country Profiles",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    description: "Compare AI governance profiles across countries",
  },
  {
    id: "predictions",
    label: "Predictions",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    description: "Review 2025 predictions and vote on 2026 outlook",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("radar");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}takshashila-logo.svg`}
                alt="Takshashila Institution"
                className="h-9 w-auto"
              />
              <p className="text-lg font-bold text-gray-900 leading-tight">State of AI Governance 2025</p>
            </div>
            <a
              href="https://takshashila.org.in/content/publications/20260217-state-of-ai-governance-2025.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#5c1237] hover:underline font-medium hidden sm:block"
            >
              Read the Report →
            </a>
          </div>

          {/* Tab nav */}
          <div className="flex gap-0 -mb-px">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-[#5c1237] text-[#5c1237]"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero strip */}
      <div className="bg-[#5c1237] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
          <h1 className="text-xl font-bold">{TABS.find((t) => t.id === activeTab)?.label}</h1>
          <p className="text-sm text-rose-200 mt-0.5">
            {TABS.find((t) => t.id === activeTab)?.description}
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === "radar" && <RadarExplorer />}
        {activeTab === "predictions" && <PredictionTracker />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-8 py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">
            Interactive explorer for the Takshashila State of AI Governance 2025 report.
          </p>
          <a
            href="https://takshashila.org.in/content/publications/20260217-state-of-ai-governance-2025.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#5c1237] hover:underline font-medium"
          >
            Full Report ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
