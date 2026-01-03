import { IsMongoId } from 'class-validator';

export class ToggleTaskStatusDto {
  @IsMongoId()
  taskId: string;
}
