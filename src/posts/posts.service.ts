import { ForbiddenException, Injectable, Inject, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { User, UserRole } from '../auth/entities/auth.entity.js';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from '@nestjs/cache-manager';
import { findPostdQueryDto } from './dto/find-posts-query.dto.js';
import { PaginatedResponse } from '../pagination/interfaces/paginated-response.js';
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

  private postListcacheKeys: Set<string> = new Set();
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) { }

  private generatePostListCacheKey(query: findPostdQueryDto): string {
    const { page = 1, limit = 10, title } = query;
    return `post_list_page${page}_limit${limit}_title${title || 'all'}`;
  }
  async findAll(query: findPostdQueryDto): Promise<PaginatedResponse<Post>> {
    const cacheKey = this.generatePostListCacheKey(query);

    this.postListcacheKeys.add(cacheKey)

    const getCachedData = await this.cacheManager.get<PaginatedResponse<Post>>(cacheKey);

    if (getCachedData) {
      console.log(`Cache Hit -------> Returning Post List From Cache ${cacheKey}`);
      return getCachedData
    }
    console.log(`cache Miss --------> Returning Posts List From Database`);

    const { page = 1, limit = 10, title } = query
    const skip = (page - 1) * limit
    const queryBuilder = this.postsRepository.createQueryBuilder('post')
      .leftJoinAndSelect('post.authorName', 'authorName').orderBy('post.createdAt', 'DESC')
      .skip(skip).take(limit)

    if (title) {
      queryBuilder.andWhere('post.title ILike :title', { title: `%${title}%` })
    }
    const [items, totalItems] = await queryBuilder.getManyAndCount();
    const totalPages = Math.ceil(totalItems / limit)

    const responseResult = {
      items,
      meta: {
        currentPage: page,
        itemsPerPage: limit,
        totalItems,
        totalPages,
        hasPreviousPage: page > 1,
        hasNextPage: page < totalPages,
      }
    }
    await this.cacheManager.set(cacheKey, responseResult, 300000);

    return responseResult;

  }

  async findOne(id: number): Promise<Post> {

    const cacheKey = `post_${id}`
    const cachedPost = await this.cacheManager.get<Post>(cacheKey)
    if (cachedPost) {
      console.log(`Cache Hit -------> Returning Post From Cache ${cacheKey}`);
      return cachedPost
    }
    console.log(`cache Miss --------> Returning Posts From Database`);


    const singlePost = await this.postsRepository.findOne({ where: { id }, relations: { authorName: true } });
    if (!singlePost) {
      throw new NotFoundException(`Post with id ${id} is not found`)
    }
     await this.cacheManager.set(cacheKey, singlePost, 300000);

    return singlePost
  }
  async create(createPostData: CreatePostDto, authorName: User): Promise<Post> {
    const newPost = this.postsRepository.create({
      title: createPostData.title,
      content: createPostData.content,
      authorName
    })

     await this.invalidatedAllcaches()
    return this.postsRepository.save(newPost);
  }

  async update(id: number, updatePostData: UpdatePostDto, user: User): Promise<Post> {
    const updatedPost = await this.findOne(id);
    if (updatedPost.authorName.id !== user.id && user.role !== UserRole.Admin) { throw new ForbiddenException('You can only update your own posts') }

    if (updatePostData.title) {
      updatedPost.title = updatePostData.title
    }

    if (updatePostData.content) {
      updatedPost.content = updatePostData.content
    }

    const findUpdatedPosts= await this.postsRepository.save(updatedPost)

    await this.cacheManager.del(`post_${id}`)

    await this.invalidatedAllcaches()

    return findUpdatedPosts
  }

  async remove(id: number): Promise<void> {
    const deletedPost = await this.findOne(id)
    await this.postsRepository.remove(deletedPost)

    await this.cacheManager.del(`post_${id}`)

    await this.invalidatedAllcaches()
  }
  private async invalidatedAllcaches(): Promise<void>{
    console.log(`Invalidating ${this.postListcacheKeys.size} list cache entries`);

    for (const key of this.postListcacheKeys){
      await this.cacheManager.del(key)
    }
    this.postListcacheKeys.clear()
    
  }
}
