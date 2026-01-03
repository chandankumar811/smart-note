import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Task } from "./schemas/task.schema";
import { AddTaskDto } from "./dto/add-task.dto";
import { NotFoundError } from "rxjs";

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
  ) {}

  async addTask(data: AddTaskDto, userId:string) {
    // console.log(data)
    await this.taskModel.create({...data, userId});
    return { message: "New task added" };
  }

  async getAllTask(userId: string){
    const tasks = await this.taskModel.find({userId: userId});
    return {
      tasks, 
      message: "Fetch all tasks successfully"
    }
  }

  async deleteTaskById(taskId: string) {
    console.log("SERVICE taskId:", taskId);
    const deletedTask = await this.taskModel.findByIdAndDelete(taskId);

    if(!deletedTask) {
      throw new NotFoundException("Task not found");
    }

    return {
      message: "Task delete successfully"
    }
  }

  async toggleTaskStatus(taskId: string) {
    const task = await this.taskModel.findById(taskId);
    console.log(task)
    if(!task) {
      throw new NotFoundException("Task not found");
    }

    task.status = task.status === 'completed' ? 'pending' : 'completed';

    await task.save();

    return {
      message: 'Task status updated successfully',
      status: task.status
    }
  }
}
