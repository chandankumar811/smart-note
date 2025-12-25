import { Controller, Get, Param, BadRequestException, Post, Body } from '@nestjs/common';
import { Types } from 'mongoose';
import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}



  @Post('register')
  register(@Body() body: RegisterUserDto){
    return this.usersService.register(body);
  }

  @Post('verify-email')
  async verifyEmail(@Body('token') token: string){
    console.log("VERIFY TOKEN RECEIVED:", token);
    return this.usersService.verifyEmail(token);
  }

  // @Post('login')
  // login(@Body() body: LoginUserDto) {
  //   return this.usersService.login(body);
  // }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user id');
    }

    return this.usersService.findById(id);
  }
}
