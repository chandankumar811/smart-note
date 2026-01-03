"use client";

import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";
import { deleteTaskById, getAllTasks, toggleTaskStatus } from "@/lib/task";

export default function TaskList() {
  const [tasks, setTasks] = useState<any[]>([]);

  const deleteTask = async (id: string) => {
    // console.log("Task id", id)
  try {
    await deleteTaskById(id);

    // update UI
    setTasks((prev) => prev.filter((task) => task._id !== id));
  } catch (err: any) {
    console.log(err?.response?.data?.message);
  }
};


  useEffect(() => {
    getAllTasks().then((res) => setTasks(res.tasks));
  }, []);

  const toggleTasksStatus = async (id: string) => {
  // 🔄 Optimistic UI update
  setTasks((prev) =>
    prev.map((task) =>
      task._id === id
        ? {
            ...task,
            status: task.status === "completed" ? "pending" : "completed",
          }
        : task
    )
  );

  try {
    await toggleTaskStatus(id);
  } catch (err: any) {
    console.log(err?.response?.data?.message);

    // ❌ rollback if API fails
    setTasks((prev) =>
      prev.map((task) =>
        task._id === id
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task
      )
    );
  }
};

  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            deleteTask={deleteTask}
            key={task._id}
            task={task}
            onToggleStatus={toggleTasksStatus}
          />
        ))
      )}
    </div>
  );
}
