import { IsEnum, IsString, IsDateString } from "class-validator";

export enum TaskCategory {
  WORK = "work",
  PERSONAL = "personal",
  LEARNING = "learning",
}

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
}

export enum TaskStatus {
  PENDING = "pending",
  IN_PROGRESS = "in-progress",
  COMPLETED = "completed",
}

export class AddTaskDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsEnum(TaskCategory)
  category!: TaskCategory;

  @IsEnum(TaskPriority)
  priority!: TaskPriority;

  @IsEnum(TaskStatus)
  status!: TaskStatus;

  @IsDateString()
  dueDate!: string;
}
