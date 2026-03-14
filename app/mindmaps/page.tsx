import Link from "next/link";
import { mindMaps, boards, getInitials } from "@/lib/mockData";
import { Plus, Network, Link as LinkIcon, Lightbulb } from "lucide-react";

export default function MindMapsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mind Maps</h1>
          <p className="text-gray-500 mt-1">Visualize and brainstorm your project ideas</p>
        </div>
        <Link
          href="/mindmaps/new"
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          New Mind Map
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {mindMaps.map((mindmap) => {
          const linkedBoard = boards.find((b) => b.id === mindmap.linkedBoard);
          return (
            <div key={mindmap.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:border-indigo-200 hover:shadow-md transition-all">
              {/* Mind map preview */}
              <div className="h-40 bg-gradient-to-br from-indigo-50 to-purple-50 relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 160">
                  {/* Connections */}
                  {mindmap.nodes.slice(1, 5).map((node) => (
                    <line
                      key={node.id}
                      x1={mindmap.nodes[0].x * 0.5}
                      y1={mindmap.nodes[0].y * 0.27}
                      x2={node.x * 0.5}
                      y2={node.y * 0.27}
                      stroke="#c7d2fe"
                      strokeWidth="1.5"
                    />
                  ))}
                  {/* Nodes */}
                  {mindmap.nodes.map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x * 0.5}
                        cy={node.y * 0.27}
                        r={node.type === "root" ? 16 : node.type === "branch" ? 10 : 6}
                        fill={node.color}
                        opacity={0.8}
                      />
                      {node.type !== "leaf" && (
                        <text
                          x={node.x * 0.5}
                          y={node.y * 0.27 + 4}
                          textAnchor="middle"
                          fill="white"
                          fontSize={node.type === "root" ? 6 : 5}
                          fontWeight="bold"
                        >
                          {node.label.split(" ")[0]}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{mindmap.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{mindmap.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Network className="w-4 h-4" />
                    <span>{mindmap.nodeCount} nodes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <LinkIcon className="w-4 h-4" />
                    <span>{mindmap.connectionCount} connections</span>
                  </div>
                </div>

                {linkedBoard && (
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-indigo-50 rounded-lg">
                    <LinkIcon className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="text-xs text-indigo-700">Linked to: {linkedBoard.title}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {mindmap.members.slice(0, 3).map((m) => (
                      <div
                        key={m.id}
                        className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-medium border-2 border-white -ml-1 first:ml-0"
                        title={m.name}
                      >
                        {getInitials(m.name)}
                      </div>
                    ))}
                    <span className="text-xs text-gray-500 ml-2">{mindmap.members.length} members</span>
                  </div>
                  <Link
                    href={`/mindmaps/${mindmap.id}`}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Open →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tips section */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Mind Mapping Tips</h3>
            <ul className="space-y-1 text-sm text-white/80">
              <li>• Start with a central topic and branch outward</li>
              <li>• Use colors to categorize different themes</li>
              <li>• Keep node labels short and descriptive</li>
              <li>• Link mind maps to boards for better project tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
