import { useState, useEffect } from "react";
import { PAST_PREDICTIONS, FUTURE_PREDICTIONS } from "../data/predictions";

const VOTE_KEY = "soaig_prediction_votes_v1";

const OUTCOME_CONFIG = {
  correct: {
    label: "Correct",
    icon: "✓",
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    badge: "bg-emerald-100 text-emerald-800 border border-emerald-300",
    dot: "bg-emerald-500",
  },
  partial: {
    label: "Partially Correct",
    icon: "◑",
    bg: "bg-amber-50",
    border: "border-amber-300",
    badge: "bg-amber-100 text-amber-800 border border-amber-300",
    dot: "bg-amber-500",
  },
  incorrect: {
    label: "Incorrect",
    icon: "✗",
    bg: "bg-red-50",
    border: "border-red-300",
    badge: "bg-red-100 text-red-800 border border-red-300",
    dot: "bg-red-500",
  },
};

const CONFIDENCE_CONFIG = {
  High:     { label: "High",     cls: "bg-[#5c1237] text-white" },
  Moderate: { label: "Moderate", cls: "bg-amber-100 text-amber-800 border border-amber-300" },
  Low:      { label: "Low",      cls: "bg-gray-100 text-gray-600 border border-gray-300" },
};

const VOTE_OPTIONS = [
  { key: "agree",     label: "Likely",     icon: "↑", color: "text-emerald-600", activeBg: "bg-emerald-50 border-emerald-400" },
  { key: "uncertain", label: "Uncertain",  icon: "~", color: "text-amber-600",   activeBg: "bg-amber-50 border-amber-400" },
  { key: "disagree",  label: "Unlikely",   icon: "↓", color: "text-red-500",     activeBg: "bg-red-50 border-red-400" },
];

function loadVotes() {
  try {
    const raw = localStorage.getItem(VOTE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveVotes(votes) {
  try {
    localStorage.setItem(VOTE_KEY, JSON.stringify(votes));
  } catch {}
}

function ConfidenceBadge({ confidence }) {
  if (!confidence) return null;
  const cfg = CONFIDENCE_CONFIG[confidence];
  if (!cfg) return null;
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

function VoteBar({ counts, total }) {
  if (total === 0) return null;
  const pct = (n) => Math.round((n / total) * 100);
  return (
    <div className="mt-3">
      <div className="flex rounded-full overflow-hidden h-2">
        {VOTE_OPTIONS.map((opt) => (
          <div
            key={opt.key}
            className={`transition-all duration-500 ${
              opt.key === "agree" ? "bg-emerald-400" : opt.key === "uncertain" ? "bg-amber-400" : "bg-red-400"
            }`}
            style={{ width: `${pct(counts[opt.key] || 0)}%` }}
          />
        ))}
      </div>
      <div className="flex justify-between mt-1">
        {VOTE_OPTIONS.map((opt) => (
          <span key={opt.key} className={`text-xs ${opt.color}`}>
            {opt.label} {pct(counts[opt.key] || 0)}%
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-400 text-right mt-0.5">
        {total} {total === 1 ? "vote" : "votes"}
      </p>
    </div>
  );
}

function PastPredictionCard({ prediction }) {
  const cfg = OUTCOME_CONFIG[prediction.outcome];

  return (
    <details className={`group border rounded-xl overflow-hidden ${cfg.border}`}>
      <summary className={`flex items-start gap-3 px-4 py-3 cursor-pointer list-none hover:brightness-95 ${cfg.bg}`}>
        <div className={`shrink-0 mt-0.5 w-6 h-6 rounded-full ${cfg.dot} flex items-center justify-center text-white text-xs font-bold`}>
          {cfg.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.badge}`}>{cfg.label}</span>
            {prediction.confidence && <ConfidenceBadge confidence={prediction.confidence} />}
            {prediction.region && <span className="text-xs text-gray-400">{prediction.region}</span>}
          </div>
          <p className="text-sm text-gray-700 leading-snug">{prediction.text}</p>
        </div>
        <svg
          className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform mt-1 shrink-0"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-4 pb-4 pt-3 bg-white border-t border-gray-100">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Assessment</p>
        <p className="text-sm text-gray-600 leading-relaxed">{prediction.reasoning}</p>
      </div>
    </details>
  );
}

function FuturePredictionCard({ prediction, votes, onVote }) {
  const myVote = votes.userVotes?.[prediction.id];
  const counts = votes.counts?.[prediction.id] || { agree: 0, uncertain: 0, disagree: 0 };
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/60 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-gray-500 bg-white border border-gray-200 rounded px-2 py-0.5">
          {prediction.region}
        </span>
        <span className="text-xs text-gray-400">2026 Outlook</span>
        <ConfidenceBadge confidence={prediction.confidence} />
      </div>

      <div className="px-4 pt-3 pb-1">
        <p className="text-sm text-gray-800 leading-snug font-medium">{prediction.text}</p>
      </div>

      {prediction.rationale && (
        <details className="group">
          <summary className="px-4 py-2 cursor-pointer list-none">
            <span className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              <span>Rationale</span>
              <svg
                className="w-3 h-3 group-open:rotate-180 transition-transform"
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </summary>
          <div className="px-4 pb-3">
            <p className="text-xs text-gray-500 leading-relaxed">{prediction.rationale}</p>
          </div>
        </details>
      )}

      <div className="px-4 pb-4 pt-2">
        <div className="flex gap-2">
          {VOTE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              onClick={() => onVote(prediction.id, opt.key)}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                myVote === opt.key
                  ? opt.activeBg + " font-semibold shadow-sm"
                  : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
              } ${opt.color}`}
            >
              <span className="text-base leading-none">{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
        <VoteBar counts={counts} total={total} />
      </div>
    </div>
  );
}

function OutcomeSummary() {
  const counts = { correct: 0, partial: 0, incorrect: 0 };
  PAST_PREDICTIONS.forEach((p) => counts[p.outcome]++);
  const total = PAST_PREDICTIONS.length;

  return (
    <div className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 mb-5">
      {Object.entries(OUTCOME_CONFIG).map(([key, cfg]) => (
        <div key={key} className="flex-1 text-center">
          <div className={`text-2xl font-bold ${key === "correct" ? "text-emerald-600" : key === "partial" ? "text-amber-600" : "text-red-500"}`}>
            {counts[key]}
          </div>
          <div className={`text-xs mt-0.5 font-medium px-2 py-0.5 rounded-full inline-block ${cfg.badge}`}>
            {cfg.label}
          </div>
          <div className="text-xs text-gray-400 mt-1">{Math.round((counts[key] / total) * 100)}%</div>
        </div>
      ))}
    </div>
  );
}

export default function PredictionTracker() {
  const [tab, setTab] = useState("past");
  const [votes, setVotes] = useState({ userVotes: {}, counts: {} });

  useEffect(() => {
    setVotes(loadVotes());
  }, []);

  const handleVote = (predictionId, voteKey) => {
    setVotes((prev) => {
      const prevUserVote = prev.userVotes?.[predictionId];
      const prevCounts = prev.counts?.[predictionId] || { agree: 0, uncertain: 0, disagree: 0 };
      const newCounts = { ...prevCounts };

      if (prevUserVote) {
        newCounts[prevUserVote] = Math.max(0, (newCounts[prevUserVote] || 0) - 1);
      }

      let newUserVote;
      if (prevUserVote === voteKey) {
        newUserVote = null;
      } else {
        newUserVote = voteKey;
        newCounts[voteKey] = (newCounts[voteKey] || 0) + 1;
      }

      const next = {
        userVotes: { ...prev.userVotes, [predictionId]: newUserVote },
        counts: { ...prev.counts, [predictionId]: newCounts },
      };
      saveVotes(next);
      return next;
    });
  };

  const totalVotedOn = FUTURE_PREDICTIONS.filter((p) => votes.userVotes?.[p.id]).length;

  return (
    <div>
      {/* Tab switcher */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-5 w-fit">
        {[
          { key: "past",   label: "2025 Review"  },
          { key: "future", label: "2026 Outlook"  },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.key ? "bg-white shadow text-gray-800" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "past" && (
        <div>
          <div className="mb-4">
            <h3 className="text-base font-semibold text-gray-800">2025 Predictions — Assessment</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Eleven predictions made in last year's report. Click any card to expand the assessment.
            </p>
          </div>
          <OutcomeSummary />
          <div className="space-y-3">
            {PAST_PREDICTIONS.map((p) => (
              <PastPredictionCard key={p.id} prediction={p} />
            ))}
          </div>
        </div>
      )}

      {tab === "future" && (
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-gray-800">2026 Predictions — Your Assessment</h3>
              <p className="text-sm text-gray-500 mt-0.5">
                How likely are these to materialise? Cast your vote on each prediction.
              </p>
            </div>
            <div className="text-right shrink-0 ml-4">
              <div className="text-lg font-bold text-gray-700">
                {totalVotedOn}/{FUTURE_PREDICTIONS.length}
              </div>
              <div className="text-xs text-gray-400">voted</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FUTURE_PREDICTIONS.map((p) => (
              <FuturePredictionCard
                key={p.id}
                prediction={p}
                votes={votes}
                onVote={handleVote}
              />
            ))}
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            Votes are stored locally in your browser. Results accumulate across sessions.
          </p>
        </div>
      )}
    </div>
  );
}
