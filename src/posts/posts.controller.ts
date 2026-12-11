import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe, HttpCode, HttpStatus, Put, UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import type { Post as PostInterface } from './interfaces/post.interface.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { PostExistsPipe } from './pipes/post.pipes.js';
import { Post as PostEntity } from './entities/post.entity.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/user.decorators.js';
import { Roles } from '../auth/decorators/roles.decorators.js';
import { UserRole } from '../auth/entities/auth.entity.js';
import { RolesGuard } from '../auth/guards/roles-guard.js';
import { findPostdQueryDto } from './dto/find-posts-query.dto.js';
import { PaginatedResponse } from '../pagination/interfaces/paginated-response.js';
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) { }

  @Get()
  async findAll(@Query()query:findPostdQueryDto): Promise<PaginatedResponse<PostEntity>> {
    return this.postsService.findAll(query)
  }


  @Get(':id')
  findOne(@Param('id', ParseIntPipe, PostExistsPipe) id: number): Promise<PostEntity> {
    return this.postsService.findOne(id)
  }
 
  @UseGuards(JwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createPostData: CreatePostDto, @CurrentUser() user:any): Promise<PostEntity> {
    return this.postsService.create(createPostData, user)
  }
  
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id', ParseIntPipe, PostExistsPipe) id: number, @Body() updatePostData: UpdatePostDto, @CurrentUser() user:any ): Promise<PostEntity> {
    return this.postsService.update(id, updatePostData, user);
  }

  @Roles(UserRole.Admin)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe, PostExistsPipe) id: number): Promise<void> {
    this.postsService.remove(id);
  }
}
