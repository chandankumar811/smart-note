import { Module } from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { jwtAccessConfig, jwtConfig } from './jwt.config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';

@Module({
    imports: [
        UsersModule,
        JwtModule.register(jwtAccessConfig),
    ],
    providers: [AuthService, JwtStrategy],
    controllers: [AuthController],
})

export class AuthModule {}