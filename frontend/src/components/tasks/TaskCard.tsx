import { PRIORITY_COLORS, STATUS_COLORS } from "@/constants/task";
import { Task } from "@/types/task";
import { Calendar, Check, Edit2, Star, Trash2 } from "lucide-react";

type Props = {
  task: Task;
  onToggleStatus: (id: string) => void;
  deleteTask: (id: string) => void;
};

export default function TaskCard({ task, onToggleStatus, deleteTask }: Props) {
  const isCompleted = task.status === "completed";

  // console.log(task)
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggleStatus(task?._id)}
          className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0
            ${
              isCompleted
                ? "bg-green-500 border-green-500"
                : "border-gray-300 hover:border-blue-500"
            }`}
        >
          {isCompleted && <Check className="w-3 h-3 text-white" />}
        </button>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{task.description}</p>
              <div className="flex items-center gap-3 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    PRIORITY_COLORS[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    STATUS_COLORS[task.status]
                  }`}
                >
                  {task.status}
                </span>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{task.dueDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full`}></span>
                  <span className="text-sm text-gray-600 capitalize">
                    {task.category}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Star className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit2 className="w-5 h-5 text-gray-400" />
              </button>
              <button
                onClick={() => deleteTask(task?._id)}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5 text-red-400 hover:text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
