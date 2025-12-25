import { CheckSquare, FileText } from "lucide-react";

export default function Sidebar({
  activeTab,
  setActiveTab,
  tasksCount,
  notesCount,
}: {
  activeTab: string;
  setActiveTab: (v: string) => void;
  tasksCount: number;
  notesCount: number;
}) {
  const categories = [
    { id: 'all', name: 'All', color: 'bg-gray-500' },
    { id: 'work', name: 'Work', color: 'bg-blue-500' },
    { id: 'personal', name: 'Personal', color: 'bg-green-500' },
    { id: 'learning', name: 'Learning', color: 'bg-purple-500' },
  ];
  return (
    <aside className="w-64  flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              {/* Navigation Tabs */}
              <nav className="space-y-2 mb-6">
                <button
                  onClick={() => setActiveTab('tasks')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === 'tasks'
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <CheckSquare className="w-5 h-5" />
                  <span>Tasks</span>
                </button>
                <button
                  onClick={() => setActiveTab('notes')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === 'notes'
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <FileText className="w-5 h-5" />
                  <span>Notes</span>
                </button>
              </nav>

              {/* Categories */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover:bg-gray-50'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${cat.color}`}></span>
                      <span className="text-sm">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="border-t border-gray-200 mt-6 pt-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-2">Tasks Completed</div>
                  <div className="text-3xl font-bold text-gray-900">12/24</div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
  );
}
