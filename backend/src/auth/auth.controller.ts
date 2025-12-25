import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Req,
  Res,
  UnauthorizedException,
} from "@nestjs/common";
import { FastifyReply, FastifyRequest } from "fastify";
import { AuthService } from "./auth.service";
import { LoginUserDto } from "../users/dto/login-user.dto";
import { JwtAuthGuard } from "./jwt-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  async login(
    @Body() dto: LoginUserDto,
    @Res({ passthrough: true }) res: FastifyReply
  ) {
    const result = await this.authService.login(dto.email, dto.password);

    res.setCookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // seconds (Fastify expects seconds)
    });

    return { accessToken: result.accessToken };
  }

  @Post("refresh")
  async refresh(@Req() req: FastifyRequest) {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException("No refresh token");
    }

    return this.authService.refresh(refreshToken);
  }

  @Post("logout")
  logout(@Res({ passthrough: true }) res: FastifyReply) {
    res.clearCookie("refreshToken", { path: "/auth/refresh" });
    return { message: "Logged out" };
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@Req() req: any) {
    return req.user;
  }
}
