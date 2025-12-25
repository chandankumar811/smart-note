import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Task } from "./schemas/task.schema";
import { AddTaskDto } from "./schemas/dto/add-task.dto";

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
}
