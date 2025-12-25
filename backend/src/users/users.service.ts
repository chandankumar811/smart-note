import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "./schemas/user.schema";
import { RegisterUserDto } from "./dto/register-user.dto";
import * as bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { MailService } from "../mail/mail.service";
import { RedisService } from "../redis/redis.service";

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    private readonly mailService: MailService,
    private redisService: RedisService,
  ) {}

  async register(data: RegisterUserDto) {
    const existingUser = await this.userModel.findOne({ email: data.email });

    if (existingUser) {
      throw new BadRequestException("User already exists");
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userModel.create({
      name: data.fullname,
      email: data.email,
      password: hashedPassword,
      isVerified: false
    })


    const token = randomBytes(32).toString("hex");

    await this.redisService.set(
      `verify:${token}`,
      user._id.toString(),
      15 * 60
    )

    await this.mailService.sendVerificationEmail(user.email, user.name, token);

    return {
      message : 'Registration successful. Please verify your email.'
    }
  }

  async verifyEmail(token: string) {
    const userId = await this.redisService.get(`verify:${token}`);

    if (!userId) {
      throw new BadRequestException("Invalid or expired verification token....");
    }

    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new BadRequestException("User not found");
    }

    user.isVerified = true;
    await user.save();

    await this.redisService.del(`verify:${token}`)

    return { message: "Email verified successfully" };
  }

  
  async create(data: Partial<User>) {
    return this.userModel.create(data);
  }

  async findAll() {
    return this.userModel.find();
  }

  async findById(id: string) {
    return this.userModel.findById(id);
  }

  async findByEmail(email: string){
    return this.userModel.findOne({email})
  }
}
