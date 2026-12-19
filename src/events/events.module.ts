import { Module } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventsController } from './events.controller.js';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { UserRegisterListener } from './listeners/user-registered.listener.js';

@Module({
  imports:[EventEmitterModule.forRoot ({
    global: true,
    wildcard: false,
    maxListeners: 10,
    verboseMemoryLeak:true
  })],
  controllers: [EventsController],
  providers: [EventsService, UserRegisterListener],
  exports:[EventsService]
})
export class EventsModule {}
