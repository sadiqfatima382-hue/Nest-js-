import { ForbiddenException, Injectable,Inject, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { User, UserRole } from '../auth/entities/auth.entity.js';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from '@nestjs/cache-manager';
@Injectable()
export class PostsService {
  private posts: Post[] = [
    // {
    //   id: 1,
    //   title: "First title",
    //   content: "First Post Content",
    //   authorName: "Fatima",
    //   createdAt: new Date(),
    //   updatedDate: new Date(),
    // },

    // {
    //   id: 2,
    //   title: "Second title",
    //   content: "Second Post Content",
    //   authorName: "Hamza",
    //   createdAt: new Date(),
    //   updatedDate: new Date(),
    // },

    // {
    //   id: 3,
    //   title: " Third title",
    //   content: "Third Post Content",
    //   authorName: "Anam",
    //   createdAt: new Date(),
    //   updatedDate: new Date(),
    // }
  ];
   
  private postListcacheKeys: Set <string>= new Set();
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) { }
  async findAll(): Promise<Post[]> {
    return this.postsRepository.find({ relations: { authorName: true } });
  }

  async findOne(id: number): Promise<Post> {
    const singlePost = await this.postsRepository.findOne({ where: { id }, relations: { authorName: true } });
    if (!singlePost) {
      throw new NotFoundException(`Post with id ${id} is not found`)
    }
    return singlePost
  }
  async create(createPostData: CreatePostDto, authorName: User): Promise<Post> {
    const newPost = this.postsRepository.create({
      title: createPostData.title,
      content: createPostData.content,
      authorName
    })
    return this.postsRepository.save(newPost);
  }

  async update(id: number, updatePostData: UpdatePostDto, user: User): Promise<Post> {
    const updatedPost = await this.findOne(id);
    if (updatedPost.authorName.id !== user.id && user.role !== UserRole.Admin) 
      { throw new ForbiddenException('You can only update your own posts') }

    if (updatePostData.title) {
      updatedPost.title = updatePostData.title
    }

    if (updatePostData.content) {
      updatedPost.content = updatePostData.content
    }

    return this.postsRepository.save(updatedPost)
  }

  async remove(id: number): Promise<void> {
    const deletedPost = await this.findOne(id)
    await this.postsRepository.remove(deletedPost)
  }
}
