import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import { Reflector } from "@nestjs/core";
import { UserRole } from "../entities/auth.entity.js";
import { ROLES_KEY } from "../decorators/roles.decorators.js";
import { forbidden } from "joi";

@Injectable()
export class RolesGuard implements CanActivate{
    constructor(private reflector: Reflector){}

    canActivate(context: ExecutionContext): boolean{

        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
            ROLES_KEY,[
                context.getHandler(),
                context.getClass()
            ]
         );
            if(!requiredRoles){
                return true
            }
            const {user} = context.switchToHttp().getRequest()

            if(!user){
                throw new ForbiddenException('User not authenticated')

            }
            const hasRequiredRole=  requiredRoles.some(role => user.role === role)
            if(!hasRequiredRole){
                throw new ForbiddenException('Insufficient permission')

            }
            return true 
        
    }
}