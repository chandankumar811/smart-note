import { Body, Controller, Post, Get, Req, UseGuards } from "@nestjs/common";
import { Request } from "express";
import { TasksService } from "./tasks.service";
import { AddTaskDto } from "./dto/add-task.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { DeleteTaskDto } from "./dto/delete-task.dto";
import { ToggleTaskStatusDto } from "./dto/toggle-task-status.dto";

@Controller("tasks")
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post("add-task")
  addTask(@Body() body: AddTaskDto, @Req() req: Request) {
    return this.tasksService.addTask(body, req?.user?.id);
  }

  @Get("get-all-task")
  getAllTask(@Req() req: Request) {
    return this.tasksService.getAllTask(req.user?.id);
  }

  @Post("delete-task")
  deleteTaskById(@Body() deleteTaskDto: DeleteTaskDto) {
    // console.log('CONTROLLER DTO:', deleteTaskDto); 
    return this.tasksService.deleteTaskById(deleteTaskDto.taskId);
  }

  @Post('toggle-status')
  toggleStatus(@Body() dto: ToggleTaskStatusDto){
    return this.tasksService.toggleTaskStatus(dto.taskId);
  }
}
