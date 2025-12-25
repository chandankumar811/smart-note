export type Priority = "low" | "medium" | "high";

export type Status = "pending" | "in-progress" | "completed";

export type Category = "work" | "personal" | "learning";

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: string;
  category?: Category;
  isStarred?: boolean;
};
