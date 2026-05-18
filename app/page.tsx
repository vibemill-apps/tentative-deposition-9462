"use client";

import React, { useState } from 'react';
import { swipeHistory, currentWeek, lastUpdated, dataSource } from '@/lib/data';

type Range = '1M' | '3M' | 'All';

export default function Home() {
  const [range, setRange] = useState<Range>('All');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const filteredData = range === '1M'
    ? swipeHistory.slice(-4)
    : range === '3M'
    ? swipeHistory.slice(-8)
    : swipeHistory;

  const chartWidth = 800;
  const chartHeight = 400;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;

  const maxRemaining = Math.max(...filteredData.map(d => d.total));
  const minRemaining = 0;

  const xScale = (i: number) => padding.left + (i / (filteredData.length - 1)) * plotWidth;
  const yScale = (v: number) => padding.top + plotHeight - ((maxRemaining - v) / maxRemaining) * plotHeight;

  const linePath = filteredData.map((d, i) => {
    const x = xScale(i);
    const y = yScale(d.remaining);
    return `${i === 0 ? 'M' : 'L'}${x},${y}`;
  }).join(' ');

  const areaPath = linePath + ` L${xScale(filteredData.length - 1)},${yScale(minRemaining)} L${xScale(0)},${yScale(minRemaining)} Z`;

  const tickValues = [0, 25, 50, 75, 100, 125, 150];

  return (
    <main className="min-h-screen bg-zinc-850 text-zinc-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Title & caption */}
        <div className="mb-2>
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-100">
            🍽️ Swipe Tracker
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Track your campus dining swipes and predict meal plan depletion before semester end.
          </p>
        </mb-2>

        {/* Range selector */}
        <div className="flex gap-2 mb-4">
          {(['1M', '3M', 'All'] as Range[]).map<Range>).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                range === r
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div className="relative bg-zinc-900 rounded-xl p-4 border border-zinc-800">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-auto"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const mouseX = e.clientX - rect.left;
              const chartX = (mouseX / rect.width) * chartWidth;
              const dataIndex = Math.round((chartX - padding.left) / plotWidth * (filteredData.length - 1));
              if (dataIndex >= 0 && dataIndex < filteredData.length) {
                setHoveredIndex(dataIndex);
                setTooltipPos({ x: xScale(dataIndex), y: yScale(filteredData[dataIndex].remaining) });
              }
            }}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Grid lines */}
            {tickValues.map(v => (
              <g key={v}>
                <line
                  x1={padding.left}
                  y1={yScale(v)}
                  x2={chartWidth - padding.right}
                  y2={yScale(v)}
                  stroke="#27272a"
                  strokeWidth={1}
                />
                <text
                  x={padding.left - 10}
                  y={yScale(v) + 4}
                  textAnchor="end"
                  className="fill-zinc-500 text-[11px]"
                >
                  {v}
                </text>
              </g>
            ))}

            {/* X axis labels */}
            {filteredData.map((d, i) => (
              <text
                key={d.week}
                x={xScale(i)}
                y={chartHeight - 10}
                textAnchor="middle"
                className="fill-zinc-500 text-[11px]"
              >
                {d.week}
              </text>
            ))}

            {/* Area fill */}
            <path
              d={areaPath}
              fill="url(#gradient)"
              opacity={0.3}
            />

            {/* Line */}
            <path
              d={linePath}
              fill="none"
              stroke="#10b981"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Data points */}
            {filteredData.map((d, i) => (
              <circle
                key={i}
                cx={xScale(i)}
                cy={yScale(d.remaining)}
                r={hoveredIndex === i ? 6 : 4}
                fill={hoveredIndex === i ? '#10b981' : '#059669'}
                stroke="#18181b"
                strokeWidth={2}
                className="transition-all duration-150 cursor-pointer"
              />
            ))}

            {/* Tooltip */}
            {hoveredIndex !== null && (
              <g>
                <line
                  x1={tooltipPos.x}
                  y1={padding.top}
                  x2={tooltipPos.x}
                  y2={chartHeight - padding.bottom}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  opacity={0.5}
                />
                <rect
                  x={tooltipPos.x + 12}
                  y={tooltipPos.y - 30}
                  width={100}
                  height={50}
                  rx={6}
                  fill="#18181b"
                  stroke="#10b981"
                  strokeWidth={1}
                />
                <text
                  x={tooltipPos.x + 62}
                  y={tooltipPos.y - 14}
                  textAnchor="middle"
                  className="fill-zinc-100 text-xs font-medium"
                >
                  {filteredData[hoveredIndex].week}
                </text>
                <text
                  x={tooltipPos.x + 62}
                  y={tooltipPos.y + 2}
                  textAnchor="middle"
                  className="fill-emerald-400 text-xs"
                >
                  {filteredData[hoveredIndex].remaining} swipes left
                </text>
              </g>
            )}

            {/* Gradient defs */}
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Context row */}
        <div className="flex flex-wrap items-center justify-between text-xs text-zinc-500 mt-3 px-1">
          <span>📅 {currentWeek}</span>
          <span>🕐 Updated {new Date(lastUpdated).toLocaleString()}</span>
          <span>📊 Source: {dataSource}</span>
        </div>

        {/* Summary stat */}
        <div className="mt-6 text-center">
          <span className="text-3xl font-bold text-emerald-400">
            {swipeHistory[swipeHistory.length - 1].remaining}
          </span>
          <span className="text-zinc-400 ml-2">swipes remaining</span>
          <p className="text-sm text-zinc-500 mt-1">
            At current burn rate, you will run out in{' '}
            <span className="text-red-400 font-medium">~1.5 weeks</span>
          </p>
        </div>
      </div>
    </main>
  );
}
// nudge
