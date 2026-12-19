import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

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
}
