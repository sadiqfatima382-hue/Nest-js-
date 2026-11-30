import { Controller, Body, Post} from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { RegisterAuthDto } from "./dto/register.dto.js";
import { LoginAuthDto } from "./dto/Login.dto.js";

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

    
}