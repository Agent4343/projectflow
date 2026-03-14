"use client";

import { useState, useEffect, useRef } from "react";
import { Target, Clock, Trophy, BarChart3, Play, Pause, RotateCcw, CheckCircle2, Flame, Star } from "lucide-react";

const tabs = ["Daily Goals", "Focus Timer", "Achievements", "Analytics"];

const SESSIONS = [
  { id: "focus", label: "Focus", duration: 25 * 60, color: "text-indigo-600" },
  { id: "short", label: "Short Break", duration: 5 * 60, color: "text-green-600" },
  { id: "long", label: "Long Break", duration: 15 * 60, color: "text-blue-600" },
];

const ACHIEVEMENTS = [
  { id: "1", title: "First Focus", description: "Complete your first focus session", icon: "🎯", unlocked: true },
  { id: "2", title: "Streak Master", description: "Maintain a 7-day streak", icon: "🔥", unlocked: true },
  { id: "3", title: "Deep Work", description: "Complete 4 pomodoros in a row", icon: "⚡", unlocked: true },
  { id: "4", title: "Century", description: "Complete 100 focus sessions", icon: "💯", unlocked: false },
  { id: "5", title: "Team Player", description: "Collaborate on 10 tasks", icon: "🤝", unlocked: false },
  { id: "6", title: "Night Owl", description: "Complete a focus session after 10 PM", icon: "🦉", unlocked: false },
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function FocusPage() {
  const [activeTab, setActiveTab] = useState("Daily Goals");
  const [sessionType, setSessionType] = useState(SESSIONS[0]);
  const [timeLeft, setTimeLeft] = useState(SESSIONS[0].duration);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(3);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      setCompletedSessions((s) => s + 1);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft]);

  const handleSessionChange = (session: typeof SESSIONS[0]) => {
    setSessionType(session);
    setTimeLeft(session.duration);
    setIsRunning(false);
  };

  const resetTimer = () => {
    setTimeLeft(sessionType.duration);
    setIsRunning(false);
  };

  const progress = ((sessionType.duration - timeLeft) / sessionType.duration) * 100;
  const circumference = 2 * Math.PI * 80;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Focus Center</h1>
        <p className="text-gray-500 mt-1">Boost your productivity with focused work sessions</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Daily Goals" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Current Streak</p>
                  <p className="text-2xl font-bold text-gray-900">7 days</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">Keep it up! You&apos;re on fire <span aria-hidden="true">🔥</span></p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">This Week</p>
                  <p className="text-2xl font-bold text-gray-900">18h 30m</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">Focus time logged</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Goals Completed</p>
                  <p className="text-2xl font-bold text-gray-900">5 / 7</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">This week&apos;s goals</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Today&apos;s Goals</h2>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Set Today&apos;s Goal</button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Complete design mockups", done: true },
                { label: "Review pull requests", done: true },
                { label: "Team standup meeting", done: true },
                { label: "Write unit tests", done: false },
                { label: "Update documentation", done: false },
              ].map((goal, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${goal.done ? "bg-green-500 border-green-500" : "border-gray-300"}`}>
                    {goal.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm ${goal.done ? "line-through text-gray-400" : "text-gray-700"}`}>
                    {goal.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Focus Timer" && (
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 w-full max-w-md">
            {/* Session type selector */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-lg">
              {SESSIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSessionChange(s)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    sessionType.id === s.id ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Timer circle */}
            <div className="flex items-center justify-center mb-8">
              <div className="relative">
                <svg width="200" height="200" className="-rotate-90">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" strokeWidth="8" />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke={sessionType.id === "focus" ? "#6366f1" : sessionType.id === "short" ? "#22c55e" : "#3b82f6"}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (progress / 100) * circumference}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-4xl font-bold ${sessionType.color}`}>{formatTime(timeLeft)}</span>
                  <span className="text-sm text-gray-500 mt-1">{sessionType.label}</span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <button
                onClick={resetTimer}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsRunning((r) => !r)}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-colors ${
                  isRunning ? "bg-red-500 hover:bg-red-600" : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
              </button>
              <div className="w-10 h-10" />
            </div>

            <div className="text-center text-sm text-gray-500">
              Sessions completed today: <span className="font-bold text-indigo-600">{completedSessions}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Achievements" && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.id}
                className={`bg-white rounded-xl p-5 shadow-sm border transition-all ${
                  a.unlocked ? "border-indigo-100 hover:border-indigo-200" : "border-gray-100 opacity-60"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`text-3xl ${!a.unlocked && "grayscale"}`} aria-hidden="true">{a.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{a.title}</h3>
                      {a.unlocked && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{a.description}</p>
                    {a.unlocked ? (
                      <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Unlocked</span>
                    ) : (
                      <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">Locked</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Sessions", value: "47", icon: Target, color: "text-indigo-600", bg: "bg-indigo-50" },
              { label: "Total Focus Time", value: "39h", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Best Day", value: "6 sessions", icon: Trophy, color: "text-yellow-600", bg: "bg-yellow-50" },
              { label: "Avg. Daily", value: "2.8", icon: BarChart3, color: "text-green-600", bg: "bg-green-50" },
            ].map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Daily Focus (This Week)</h3>
            <div className="flex items-end gap-3 h-32">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                const heights = [60, 80, 45, 100, 75, 30, 20];
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-indigo-500 rounded-t-md transition-all hover:bg-indigo-600"
                      style={{ height: `${heights[i]}%` }}
                    />
                    <span className="text-xs text-gray-500">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
