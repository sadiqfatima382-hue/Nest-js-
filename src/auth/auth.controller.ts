import { Controller, Body, Post, UseGuards, Get} from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { RegisterAuthDto } from "./dto/register.dto.js";
import { LoginAuthDto } from "./dto/Login.dto.js";
import { JwtAuthGuard } from "./guards/jwt-auth.guard.js";
import { CurrentUser } from "./decorators/user.decorators.js";

@Controller('auth')
export class AuthController{
    constructor(private authService : AuthService){}
 
    @Post('register')
    register(@Body() registerAuthDto:RegisterAuthDto){
        return this.authService.register(registerAuthDto)
    }

    @Post('login')
    login(@Body() loginAuthDto:LoginAuthDto){
        return this.authService.login(loginAuthDto)
    }

    @Post('refresh')
    refreshToken(@Body('refreshToken') refreshToken:string){
        return this.authService.refreshToken(refreshToken);
    }
    
    @UseGuards(JwtAuthGuard) 
    @Get('profile')
    getProfile(@CurrentUser() user:any){
        return user;
    }
}