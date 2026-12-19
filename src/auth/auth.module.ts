import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/auth.entity.js';
import { PassportModule } from '@nestjs/passport'
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { RolesGuard } from './guards/roles-guard.js';
import { EventsModule } from '../events/events.module.js';
@Module({
  imports : [TypeOrmModule.forFeature([User]), PassportModule, JwtModule.register({}), EventsModule],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RolesGuard],
  exports:[AuthService, RolesGuard]
})
export class AuthModule {}
