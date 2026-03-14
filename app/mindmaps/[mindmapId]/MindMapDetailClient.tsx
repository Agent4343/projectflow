"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { mindMaps, boards, getInitials } from "@/lib/mockData";
import { ChevronRight, Network, Link as LinkIcon, ZoomIn, ZoomOut, RotateCcw, AlertCircle } from "lucide-react";

const CONNECTIONS: Record<string, [string, string][]> = {
  "1": [
    ["n1", "n2"], ["n1", "n3"], ["n1", "n4"], ["n1", "n5"],
    ["n2", "n6"], ["n2", "n7"], ["n3", "n8"], ["n3", "n9"],
    ["n4", "n10"], ["n4", "n11"], ["n5", "n12"], ["n5", "n13"],
  ],
  "2": [
    ["n1", "n2"], ["n1", "n3"], ["n1", "n4"], ["n1", "n5"],
    ["n2", "n6"], ["n2", "n7"], ["n3", "n8"], ["n3", "n9"],
  ],
};

export default function MindMapDetailClient() {
  const params = useParams();
  const mindmapId = params?.mindmapId as string;
  const mindmap = mindMaps.find((m) => m.id === mindmapId);

  const [zoom, setZoom] = useState(1);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  if (!mindmap) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-16">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">Mind map not found</h2>
        </div>
      </div>
    );
  }

  const linkedBoard = boards.find((b) => b.id === mindmap.linkedBoard);
  const connections = CONNECTIONS[mindmapId] ?? [];

  const getNodeById = (id: string) => mindmap.nodes.find((n) => n.id === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/mindmaps" className="hover:text-gray-700">Mind Maps</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900 font-medium">{mindmap.title}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{mindmap.title}</h1>
          <p className="text-gray-500 mt-1">{mindmap.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs text-gray-600 px-2 min-w-[40px] text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-6 mb-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-indigo-500" />
          <span>{mindmap.nodeCount} nodes</span>
        </div>
        <div className="flex items-center gap-2">
          <LinkIcon className="w-4 h-4 text-indigo-500" />
          <span>{mindmap.connectionCount} connections</span>
        </div>
        {linkedBoard && (
          <Link
            href={`/boards/${linkedBoard.id}`}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
          >
            <LinkIcon className="w-4 h-4" />
            <span>Linked: {linkedBoard.title}</span>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Canvas */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div
            className="relative bg-gradient-to-br from-slate-50 to-indigo-50"
            style={{ height: "500px", overflow: "hidden" }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 800 500"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center", transition: "transform 0.2s" }}
            >
              {/* Connections */}
              {connections.map(([fromId, toId]) => {
                const from = getNodeById(fromId);
                const to = getNodeById(toId);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="#c7d2fe"
                    strokeWidth="2"
                    strokeDasharray={to.type === "leaf" ? "4,4" : "none"}
                  />
                );
              })}

              {/* Nodes */}
              {mindmap.nodes.map((node) => {
                const isSelected = selectedNode === node.id;
                const r = node.type === "root" ? 40 : node.type === "branch" ? 28 : 18;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(isSelected ? null : node.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r}
                      fill={node.color}
                      opacity={isSelected ? 1 : 0.85}
                      stroke={isSelected ? "#312e81" : "white"}
                      strokeWidth={isSelected ? 3 : 2}
                      className="transition-all duration-200"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill="white"
                      fontSize={node.type === "root" ? 9 : node.type === "branch" ? 8 : 7}
                      fontWeight={node.type !== "leaf" ? "bold" : "normal"}
                    >
                      {node.label.length > 10 ? node.label.slice(0, 8) + "…" : node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Selected node info */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Node Details</h3>
            {selectedNode ? (
              (() => {
                const node = getNodeById(selectedNode);
                return node ? (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: node.color }} />
                      <p className="font-medium text-gray-900 text-sm">{node.label}</p>
                    </div>
                    <p className="text-xs text-gray-500 capitalize">Type: {node.type}</p>
                  </div>
                ) : null;
              })()
            ) : (
              <p className="text-xs text-gray-400">Click a node to see details</p>
            )}
          </div>

          {/* Team */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Team</h3>
            <div className="space-y-2">
              {mindmap.members.map((m) => (
                <div key={m.id} className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-medium">
                    {getInitials(m.name)}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Node list */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">All Nodes</h3>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {mindmap.nodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id === selectedNode ? null : node.id)}
                  className={`w-full text-left flex items-center gap-2 p-1.5 rounded-lg transition-colors text-xs ${
                    selectedNode === node.id ? "bg-indigo-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: node.color }} />
                  <span className="truncate text-gray-700">{node.label}</span>
                  <span className="text-gray-400 capitalize ml-auto">{node.type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
