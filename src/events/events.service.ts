import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { User } from '../auth/entities/auth.entity.js';

export interface UserRegisterEvent{
    user:{
        id: number;
        email:string;
        name:string;
    },
    timeStamp: Date
}

@Injectable()
export class EventsService {
    constructor(
        private readonly eventEmitter: EventEmitter2
    ){}

    emitUserRegistered(user:User): void{
        const userRegisterEventData : UserRegisterEvent = {
            user:{
                id:user.id,
                email:user.email,
                name: user.name,
            },
            timeStamp: new Date()
        }
        this.eventEmitter.emit('user.registered', userRegisterEventData)
    }
}
