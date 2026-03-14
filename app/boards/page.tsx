import Link from "next/link";
import { boards, getInitials } from "@/lib/mockData";
import { Plus, Users, CheckSquare } from "lucide-react";

export default function BoardsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Boards</h1>
          <p className="text-gray-500 mt-1">Manage your projects and tasks</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
          <Plus className="w-4 h-4" />
          New Board
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {boards.map((board) => {
          const todoCount = board.tasks.filter((t) => t.status === "todo").length;
          const inProgressCount = board.tasks.filter((t) => t.status === "in-progress").length;
          const reviewCount = board.tasks.filter((t) => t.status === "review").length;
          const doneCount = board.tasks.filter((t) => t.status === "done").length;
          const progress = board.tasks.length > 0
            ? Math.round((doneCount / board.tasks.length) * 100)
            : 0;

          return (
            <div key={board.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:border-indigo-200 hover:shadow-md transition-all">
              <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500" />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{board.title}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{board.description}</p>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-slate-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-500">To Do</p>
                    <p className="text-lg font-bold text-gray-900">{todoCount}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-blue-600">In Progress</p>
                    <p className="text-lg font-bold text-blue-700">{inProgressCount}</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-purple-600">Review</p>
                    <p className="text-lg font-bold text-purple-700">{reviewCount}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <CheckSquare className="w-3.5 h-3.5" />
                      <span>{board.tasks.length} tasks</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Users className="w-3.5 h-3.5" />
                      <span>{board.members.length} members</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {board.members.slice(0, 3).map((m) => (
                      <div
                        key={m.id}
                        className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs flex items-center justify-center font-medium border-2 border-white -ml-1 first:ml-0"
                        title={m.name}
                      >
                        {getInitials(m.name)}
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/boards/${board.id}`}
                  className="mt-4 w-full block text-center py-2 px-4 rounded-lg border border-indigo-200 text-indigo-600 text-sm font-medium hover:bg-indigo-50 transition-colors"
                >
                  Open Board
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
