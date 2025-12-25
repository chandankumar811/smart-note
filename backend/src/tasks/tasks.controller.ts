import { Body, Controller, Post, Get, Req, UseGuards } from "@nestjs/common";
import { Request } from "express";
import { TasksService } from "./tasks.service";
import { AddTaskDto } from "./schemas/dto/add-task.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("tasks")
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post("add-task")
  addTask(@Body() body: AddTaskDto, @Req() req: Request) {
    return this.tasksService.addTask(body, req?.user?.id);
  }

  @Get("get-all-task")
  getAllTask(@Req() req: Request){
    return this.tasksService.getAllTask(req.user?.id);
  }

  @Post("delete-task")
  deleteTask(@Body(): )

}
