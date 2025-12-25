"use client";

import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";
import { getAllTasks } from "@/lib/task";

export default function TaskList() {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    getAllTasks().then((res) => setTasks(res.tasks));
  }, []);

  const toggleTaskStatus = (id: string) => {
  setTasks(prev =>
    prev.map(task =>
      task.id === id
        ? {
            ...task,
            status: task.status === "completed" ? "pending" : "completed",
          }
        : task
    )
  );
};


  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onToggleStatus={toggleTaskStatus}
          />
        ))
      )}
    </div>
  );
}
