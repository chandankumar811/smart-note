
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import {JwtService} from '@nestjs/jwt'
import {randomBytes} from 'crypto'
import { RedisService } from '../redis/redis.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
        private readonly redisService: RedisService
    ){}

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);

        if(!user){
            throw new UnauthorizedException('Invalid credentials');
        }

        if(!user.isVerified){
            throw new UnauthorizedException('Email not verified');
        }

        const isPasswordVaild = await bcrypt.compare(password, user.password);

        if(!isPasswordVaild) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const payload = {
            sub: user._id.toString(),
            email: user.email,
        };

        const accessToken = this.jwtService.sign(payload);

        const refreshToken = randomBytes(40).toString('hex');

        await this.redisService.set(
            `refresh:${refreshToken}`,
            user._id.toString(),
            7 * 24 * 60 * 60,
        )

        return {
            accessToken,
            refreshToken,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
            }
        }
    }

    async refresh(refreshToken: string){
        const userId = await this.redisService.get(`refresh:${refreshToken}`);

        if(!userId){
            throw new UnauthorizedException('Invalid refresh token');
        }

        const user = await this.usersService.findById(userId);

        if(!user) {
            throw new UnauthorizedException('user not found')
        }

        const payload = {
            sub: user._id.toString(),
            email: user.email,
        };

        const newAccessToken = this.jwtService.sign(payload);

        return {
            accessToken: newAccessToken,
        };
    }

    async logout(refreshToken: string){
        await this.redisService.del(`refresh${refreshToken}`);

        return {
            message: 'Logged out successfully'
        };
    }
}