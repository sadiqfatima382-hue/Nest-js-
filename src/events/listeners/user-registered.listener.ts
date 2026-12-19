import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import * as eventsService from "../events.service.js";

@Injectable()
export class UserRegisterListener{
    private readonly logger = new Logger(UserRegisterListener.name);

    @OnEvent('user.registered')
    handleUserRegisteredEvent(event: eventsService.UserRegisterEvent):void{
      const {user, timeStamp} = event

      this.logger.log(`Welcome, ${user.email}! Your account created at ${timeStamp.toISOString()}`)
    }
}