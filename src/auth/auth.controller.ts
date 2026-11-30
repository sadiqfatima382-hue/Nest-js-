import { Controller, Body, Post} from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { RegisterAuthDto } from "./dto/register.dto.js";

@Controller('auth')
export class AuthController{
    constructor(private authService : AuthService){}
 
    @Post('register')
    register(@Body() registerAuthDto:RegisterAuthDto){
        return this.authService.register(registerAuthDto)
    }
}