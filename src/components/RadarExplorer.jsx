import { useState } from "react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { COUNTRIES, AXES } from "../data/countries";

// Clickable axis tick — only used in single-year (2025) view
function CustomAxisTick({ x, y, payload, onAxisClick, activeAxis }) {
  const axis = AXES.find((a) => a.key === payload.value);
  const isActive = activeAxis === payload.value;
  const lines = axis ? axis.label.split("\n") : [payload.value];

  return (
    <g onClick={() => onAxisClick(payload.value)} style={{ cursor: "pointer" }}>
      <rect
        x={x - 62}
        y={y - (lines.length * 9 + 8)}
        width={124}
        height={lines.length * 18 + 10}
        rx={5}
        fill={isActive ? "#5c1237" : "transparent"}
        stroke={isActive ? "#5c1237" : "transparent"}
        strokeWidth={1}
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x}
          y={y - (lines.length - 1 - i) * 14}
          textAnchor="middle"
          fill={isActive ? "#fff" : "#374151"}
          fontSize={11}
          fontWeight={isActive ? "600" : "500"}
        >
          {line}
        </text>
      ))}
      {!isActive && (
        <text x={x} y={y + (lines.length - 1) * 14 + 14} textAnchor="middle" fill="#9CA3AF" fontSize={9}>
          click for detail
        </text>
      )}
    </g>
  );
}

// Plain axis tick for the comparison charts (no click interaction)
function StaticAxisTick({ x, y, payload }) {
  const axis = AXES.find((a) => a.key === payload.value);
  const lines = axis ? axis.label.split("\n") : [payload.value];

  return (
    <g>
      {lines.map((line, i) => (
        <text
          key={i}
          x={x}
          y={y - (lines.length - 1 - i) * 13}
          textAnchor="middle"
          fill="#374151"
          fontSize={10}
          fontWeight="500"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

// Progress bar — no number shown
function ScoreBar({ score, color }) {
  return (
    <div className="flex-1 bg-gray-100 rounded-full h-2">
      <div
        className="h-2 rounded-full transition-all duration-500"
        style={{ width: `${score * 10}%`, backgroundColor: color }}
      />
    </div>
  );
}

function DetailPanel({ axisKey, onClose }) {
  const axis = AXES.find((a) => a.key === axisKey);

  return (
    <div className="mt-4 border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800 text-sm">
          {axis?.label.replace("\n", " ")} — Country Detail
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-lg leading-none"
          aria-label="Close panel"
        >
          ×
        </button>
      </div>

      <div className="divide-y divide-gray-100">
        {COUNTRIES.map((country) => {
          const axisData = country.axes[axisKey];
          return (
            <details key={country.id} className="group">
              <summary className="flex items-center gap-3 px-5 py-3 cursor-pointer hover:bg-gray-50 list-none">
                <span className="text-lg">{country.flag}</span>
                <span className="font-medium text-gray-700 text-sm flex-1">{country.name}</span>
                <div className="w-40">
                  <ScoreBar score={country.scores[axisKey]} color={country.color} />
                </div>
                <svg
                  className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>

              <div className="px-5 pb-4 pt-2 bg-gray-50">
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">{axisData.reasoning}</p>

                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Policies</p>
                  <ul className="space-y-1">
                    {axisData.policies.map((policy, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-2">
                        <span className="shrink-0 text-gray-300 mt-0.5">›</span>
                        <span>{policy}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Sources</p>
                  <div className="flex flex-wrap gap-1">
                    {axisData.sources.map((src, i) => (
                      <span
                        key={i}
                        className="text-xs bg-white border border-gray-200 rounded px-2 py-0.5 text-gray-500"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

// A single RadarChart panel used in comparison view
function YearRadarPanel({ year, scoreKey, activeCountries, label, sublabel }) {
  const chartData = AXES.map((axis) => {
    const row = { subject: axis.key };
    COUNTRIES.forEach((c) => {
      row[c.id] = c[scoreKey][axis.key];
    });
    return row;
  });

  return (
    <div className="flex-1 min-w-0 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
      <div className="text-center mb-1">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        {sublabel && <p className="text-xs text-gray-400">{sublabel}</p>}
      </div>
      <ResponsiveContainer width="100%" height={340}>
        <RadarChart cx="50%" cy="50%" outerRadius="62%" data={chartData}>
          <PolarGrid gridType="polygon" stroke="#E5E7EB" />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fontSize: 9, fill: "#9CA3AF" }}
            tickCount={6}
            axisLine={false}
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={(props) => <StaticAxisTick {...props} />}
          />
          {activeCountries.map((country) => (
            <Radar
              key={country.id}
              name={country.name}
              dataKey={country.id}
              stroke={country.color}
              fill={country.color}
              fillOpacity={0.12}
              strokeWidth={2}
              dot={{ r: 2.5, fill: country.color, strokeWidth: 0 }}
            />
          ))}
          <Tooltip
            formatter={(value, name) => {
              const country = COUNTRIES.find((c) => c.id === name);
              return [value + " / 10", country?.name || name];
            }}
            labelFormatter={(label) => {
              const axis = AXES.find((a) => a.key === label);
              return axis?.label.replace("\n", " ") || label;
            }}
            contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #E5E7EB" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Change indicator arrow + mini bars for the comparison table
function DeltaCell({ country, axisKey }) {
  const score2024 = country.scores2024[axisKey];
  const score2025 = country.scores[axisKey];
  const delta = score2025 - score2024;

  const arrowColor = delta > 0 ? "#10B981" : delta < 0 ? "#EF4444" : "#9CA3AF";
  const arrow = delta > 0 ? "↑" : delta < 0 ? "↓" : "–";

  return (
    <td className="px-3 py-2.5 border-b border-gray-100">
      <div className="flex items-center gap-1.5">
        <div className="flex-1 bg-gray-100 rounded-full h-1.5 relative">
          {/* 2024 bar (lighter) */}
          <div
            className="absolute top-0 left-0 h-1.5 rounded-full opacity-30"
            style={{ width: `${score2024 * 10}%`, backgroundColor: country.color }}
          />
          {/* 2025 bar (solid) */}
          <div
            className="absolute top-0 left-0 h-1.5 rounded-full"
            style={{ width: `${score2025 * 10}%`, backgroundColor: country.color }}
          />
        </div>
        <span className="text-xs font-bold w-4 shrink-0" style={{ color: arrowColor }}>
          {arrow}
        </span>
      </div>
    </td>
  );
}

export default function RadarExplorer() {
  const [selected, setSelected] = useState(
    Object.fromEntries(COUNTRIES.map((c) => [c.id, true]))
  );
  const [activeAxis, setActiveAxis] = useState(null);
  const [viewMode, setViewMode] = useState("single"); // "single" | "compare"

  const toggleCountry = (id) => {
    setSelected((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (Object.values(next).every((v) => !v)) return prev;
      return next;
    });
  };

  const handleAxisClick = (axisKey) => {
    setActiveAxis((prev) => (prev === axisKey ? null : axisKey));
  };

  const activeCountries = COUNTRIES.filter((c) => selected[c.id]);

  // Data for single-year (2025) chart
  const chartData2025 = AXES.map((axis) => {
    const row = { subject: axis.key };
    COUNTRIES.forEach((c) => { row[c.id] = c.scores[axis.key]; });
    return row;
  });

  return (
    <div>
      {/* View mode + country toggles row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        {/* Country toggles */}
        <div className="flex flex-wrap gap-2">
          {COUNTRIES.map((country) => (
            <button
              key={country.id}
              onClick={() => toggleCountry(country.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-medium transition-all duration-200 ${
                selected[country.id]
                  ? "shadow-sm"
                  : "opacity-40 bg-white border-gray-200 text-gray-400"
              }`}
              style={
                selected[country.id]
                  ? { borderColor: country.color, backgroundColor: country.color + "18", color: country.color }
                  : {}
              }
            >
              <span>{country.flag}</span>
              <span>{country.name}</span>
            </button>
          ))}
        </div>

        {/* View mode toggle */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl shrink-0">
          {[
            { key: "single", label: "2025" },
            { key: "compare", label: "2024 → 2025" },
          ].map((v) => (
            <button
              key={v.key}
              onClick={() => { setViewMode(v.key); setActiveAxis(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === v.key ? "bg-white shadow text-gray-800" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Single year view (2025) ── */}
      {viewMode === "single" && (
        <>
          <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
            <ResponsiveContainer width="100%" height={440}>
              <RadarChart cx="50%" cy="50%" outerRadius="68%" data={chartData2025}>
                <PolarGrid gridType="polygon" stroke="#E5E7EB" />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 10]}
                  tick={{ fontSize: 10, fill: "#9CA3AF" }}
                  tickCount={6}
                  axisLine={false}
                />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={(props) => (
                    <CustomAxisTick {...props} onAxisClick={handleAxisClick} activeAxis={activeAxis} />
                  )}
                />
                {activeCountries.map((country) => (
                  <Radar
                    key={country.id}
                    name={country.name}
                    dataKey={country.id}
                    stroke={country.color}
                    fill={country.color}
                    fillOpacity={0.12}
                    strokeWidth={2}
                    dot={{ r: 3, fill: country.color, strokeWidth: 0 }}
                  />
                ))}
                <Tooltip
                  formatter={(value, name) => {
                    const country = COUNTRIES.find((c) => c.id === name);
                    return [value + " / 10", country?.name || name];
                  }}
                  labelFormatter={(label) => {
                    const axis = AXES.find((a) => a.key === label);
                    return axis?.label.replace("\n", " ") || label;
                  }}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB" }}
                />
              </RadarChart>
            </ResponsiveContainer>
            {/* Custom legend — same style as comparison view */}
            <div className="flex flex-wrap justify-center gap-4 mt-2 mb-1">
              {activeCountries.map((c) => (
                <div key={c.id} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: c.color }} />
                  {c.name}
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-gray-400 mt-1">
              Click any axis label to expand country-by-country detail
            </p>
          </div>

          {/* Score summary table (bars only, no numbers) */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-200">
                    Dimension
                  </th>
                  {COUNTRIES.map((c) => (
                    <th
                      key={c.id}
                      className={`px-4 py-2 text-xs font-semibold uppercase tracking-wide border-b border-gray-200 text-center transition-opacity ${
                        selected[c.id] ? "opacity-100" : "opacity-30"
                      }`}
                      style={{ color: c.color }}
                    >
                      {c.flag} {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AXES.map((axis, i) => (
                  <tr
                    key={axis.key}
                    className={`cursor-pointer transition-colors ${
                      activeAxis === axis.key ? "bg-blue-50" : i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    } hover:bg-blue-50/50`}
                    onClick={() => handleAxisClick(axis.key)}
                  >
                    <td className="px-4 py-3 font-medium text-gray-700 border-b border-gray-100 text-xs">
                      {axis.label.replace("\n", " ")}
                    </td>
                    {COUNTRIES.map((c) => (
                      <td
                        key={c.id}
                        className={`px-4 py-3 border-b border-gray-100 transition-opacity ${
                          selected[c.id] ? "opacity-100" : "opacity-25"
                        }`}
                      >
                        <ScoreBar score={c.scores[axis.key]} color={c.color} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {activeAxis && (
            <DetailPanel axisKey={activeAxis} onClose={() => setActiveAxis(null)} />
          )}
        </>
      )}

      {/* ── Year-over-year comparison view ── */}
      {viewMode === "compare" && (
        <>
          {/* Side-by-side radar charts */}
          <div className="flex flex-col sm:flex-row gap-4">
            <YearRadarPanel
              year="2024"
              scoreKey="scores2024"
              activeCountries={activeCountries}
              label="2024"
            />
            <YearRadarPanel
              year="2025"
              scoreKey="scores"
              activeCountries={activeCountries}
              label="2025"
            />
          </div>

          {/* Shared legend */}
          <div className="flex flex-wrap justify-center gap-4 mt-3 mb-1">
            {activeCountries.map((c) => (
              <div key={c.id} className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: c.color }} />
                {c.name}
              </div>
            ))}
          </div>

          {/* Change table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-200">
                    Dimension
                  </th>
                  {COUNTRIES.map((c) => (
                    <th
                      key={c.id}
                      className={`px-3 py-2 text-xs font-semibold uppercase tracking-wide border-b border-gray-200 text-left transition-opacity ${
                        selected[c.id] ? "opacity-100" : "opacity-30"
                      }`}
                      style={{ color: c.color }}
                    >
                      {c.flag} {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AXES.map((axis, i) => (
                  <tr
                    key={axis.key}
                    className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-700 border-b border-gray-100 text-xs">
                      {axis.label.replace("\n", " ")}
                    </td>
                    {COUNTRIES.map((c) => (
                      <DeltaCell
                        key={c.id}
                        country={c}
                        axisKey={axis.key}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-gray-400 text-center mt-2">
              Bar shows 2025 level (faint overlay = 2024). Arrow indicates direction of change.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
