import React, { useState } from "react";
import { ArrowRight, ArrowDown, Layers, GitCommit, ShieldCheck } from "lucide-react";

const TABS = [
  { id: "topology", label: "01 Topology", icon: Layers },
  { id: "lifecycle", label: "02 Request Flow", icon: GitCommit },
  { id: "security", label: "03 Security & DB", icon: ShieldCheck },
];

export default function ArchitectureDiagram({ architecture }) {
  const [activeTab, setActiveTab] = useState("topology");

  if (!architecture) return null;

  const { layers = [], flows = [], lifecycle = [], security = [], performance = [] } = architecture;

  return (
    <div className="border border-zinc-800 bg-black/70">
      {/* Header Bar + Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 border-b border-zinc-800 bg-zinc-950/90">
        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
          System Architecture &amp; Spec
        </span>

        <div className="flex flex-wrap gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border transition-colors ${
                  active
                    ? "bg-zinc-100 text-black border-zinc-100 font-semibold"
                    : "bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                <Icon size={11} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: TOPOLOGY FLOW */}
      {activeTab === "topology" && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-stretch">
            {layers.map((layer, idx) => (
              <div
                key={layer.id || idx}
                className="relative flex flex-col border border-zinc-800 bg-zinc-950/90 p-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-dashed border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {layer.tag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 shrink-0" />
                </div>

                <p className="text-xs font-semibold text-zinc-100 mb-2 leading-snug">
                  {layer.title}
                </p>

                <div className="space-y-1.5 mt-auto">
                  {layer.nodes.map((node, nIdx) => (
                    <div
                      key={nIdx}
                      className="px-2 py-1 bg-zinc-900/90 border border-zinc-800/90 text-[11px] font-mono text-zinc-300 leading-tight"
                    >
                      {node}
                    </div>
                  ))}
                </div>

                {idx < layers.length - 1 && (
                  <div className="flex md:hidden justify-center pt-2 text-zinc-600">
                    <ArrowDown size={13} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Key Inter-Layer Edges */}
          {flows.length > 0 && (
            <div className="border-t border-dashed border-zinc-800 pt-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Verified Data &amp; Control Paths
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {flows.map((flow, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-2.5 py-1.5 bg-zinc-950 border border-zinc-800/80 text-[11px] font-mono text-zinc-400"
                  >
                    <span className="text-zinc-200 shrink-0">{flow.from}</span>
                    <ArrowRight size={11} className="text-zinc-600 shrink-0" />
                    <span className="text-zinc-200 shrink-0">{flow.to}</span>
                    <span className="text-zinc-500 truncate ml-auto">
                      {flow.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REQUEST LIFECYCLE */}
      {activeTab === "lifecycle" && (
        <div className="p-4 space-y-2.5">
          {lifecycle.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 bg-zinc-950/90 border border-zinc-800/80"
            >
              <span className="shrink-0 w-6 h-6 border border-zinc-700 bg-zinc-900 flex items-center justify-center text-[11px] font-mono text-zinc-200">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold text-zinc-100">
                  {step.title}
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: SECURITY & DB BOUNDARIES */}
      {activeTab === "security" && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Isolation, ACID &amp; Auth Controls
            </p>
            <div className="space-y-1.5">
              {security.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-zinc-950 border border-zinc-800/80 text-xs space-y-1"
                >
                  <p className="font-mono font-medium text-zinc-200 text-[11px]">
                    {item.title}
                  </p>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Database Schema &amp; Performance
            </p>
            <div className="space-y-1.5">
              {performance.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-zinc-950 border border-zinc-800/80 text-xs space-y-1"
                >
                  <p className="font-mono font-medium text-zinc-200 text-[11px]">
                    {item.title}
                  </p>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
