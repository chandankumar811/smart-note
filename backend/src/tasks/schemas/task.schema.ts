import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

@Schema({ timestamps: true })
export class Task extends Document {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({
    required: true,
    default: "work",
    enum: ["work", "personal", "learning"],
  })
  category!: string;

  @Prop({ required: true, enum: ["low", "medium", "high"], default: "medium" })
  priority!: string;

  @Prop({
    required: true,
    default: "pending",
    enum: ["pending", "in-progress", "completed"],
  })
  status!: string;

  @Prop({ required: true })
  dueDate!: string;

  @Prop({
    type: Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  })
  userId!: Types.ObjectId;
}

export const TaskSchema = SchemaFactory.createForClass(Task);