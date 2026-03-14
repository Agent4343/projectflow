"use client";

import { useState } from "react";
import Link from "next/link";
import { boards, tasks, getInitials, getPriorityColor } from "@/lib/mockData";
import { BarChart3, CheckCircle2, Clock, Layers, TrendingUp, Users, Calendar, Target } from "lucide-react";

const tabs = ["Overview", "Timeline", "Productivity", "Analytics"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("Overview");

  const totalTasks = tasks.length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const activeBoards = boards.length;

  const overallProgress = Math.round((completed / totalTasks) * 100);

  const stats = [
    { label: "Total Tasks", value: totalTasks, icon: Layers, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "In Progress", value: inProgress, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
    { label: "Active Boards", value: activeBoards, icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Management Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your team&apos;s progress and productivity</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
                  </div>
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Overview */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Overall Progress</h2>
              <span className="text-2xl font-bold text-indigo-600">{overallProgress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
              <div
                className="bg-indigo-600 h-3 rounded-full transition-all"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6">
              {[
                { label: "To Do", count: tasks.filter((t) => t.status === "todo").length, color: "bg-slate-400" },
                { label: "In Progress", count: inProgress, color: "bg-blue-500" },
                { label: "Review", count: tasks.filter((t) => t.status === "review").length, color: "bg-purple-500" },
                { label: "Done", count: completed, color: "bg-green-500" },
              ].map(({ label, count, color }) => (
                <div key={label} className="text-center">
                  <div className={`w-3 h-3 ${color} rounded-full mx-auto mb-1`} />
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className="text-lg font-bold text-gray-900">{count}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Boards */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Boards</h2>
              <Link href="/boards" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {boards.map((board) => {
                const boardProgress = board.tasks.length > 0
                  ? Math.round((board.tasks.filter((t) => t.status === "done").length / board.tasks.length) * 100)
                  : 0;
                return (
                  <Link
                    key={board.id}
                    href={`/boards/${board.id}`}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all"
                  >
                    <h3 className="font-semibold text-gray-900 mb-1">{board.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{board.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span>{board.tasks.length} tasks</span>
                      <span>{boardProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-indigo-500 h-1.5 rounded-full"
                        style={{ width: `${boardProgress}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1 mt-4">
                      {board.members.slice(0, 3).map((m) => (
                        <div
                          key={m.id}
                          className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-medium"
                          title={m.name}
                        >
                          {getInitials(m.name)}
                        </div>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Timeline" && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Task Timeline</h2>
          </div>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-1 h-12 rounded-full bg-indigo-500 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">{task.title}</p>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span>Due: {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    <span>Assignee: {task.assignee.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Productivity" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Focus Sessions This Week", value: "12", icon: Target, color: "text-indigo-600", bg: "bg-indigo-50" },
              { label: "Total Focus Time", value: "18h 30m", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Tasks Completed", value: completed.toString(), icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
            ].map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <p className="text-sm text-gray-500">{label}</p>
                </div>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Team Productivity</h3>
            <div className="space-y-4">
              {["Alice Johnson", "Bob Smith", "Carol Davis", "David Wilson", "Eva Brown"].map((name, i) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-medium flex-shrink-0">
                    {getInitials(name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{name}</span>
                      <span className="text-gray-500">{[85, 72, 90, 68, 78][i]}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${[85, 72, 90, 68, 78][i]}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900">Task Distribution</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "To Do", count: tasks.filter((t) => t.status === "todo").length, color: "bg-slate-400", total: tasks.length },
                  { label: "In Progress", count: inProgress, color: "bg-blue-500", total: tasks.length },
                  { label: "Review", count: tasks.filter((t) => t.status === "review").length, color: "bg-purple-500", total: tasks.length },
                  { label: "Done", count: completed, color: "bg-green-500", total: tasks.length },
                ].map(({ label, count, color, total }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{label}</span>
                      <span className="font-medium text-gray-900">{count} ({Math.round((count / total) * 100)}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className={`${color} h-2 rounded-full`} style={{ width: `${(count / total) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900">Priority Breakdown</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Urgent", count: tasks.filter((t) => t.priority === "urgent").length, color: "bg-red-500" },
                  { label: "High", count: tasks.filter((t) => t.priority === "high").length, color: "bg-orange-500" },
                  { label: "Medium", count: tasks.filter((t) => t.priority === "medium").length, color: "bg-yellow-500" },
                  { label: "Low", count: tasks.filter((t) => t.priority === "low").length, color: "bg-green-500" },
                ].map(({ label, count, color }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{label}</span>
                      <span className="font-medium text-gray-900">{count}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className={`${color} h-2 rounded-full`} style={{ width: `${(count / tasks.length) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
