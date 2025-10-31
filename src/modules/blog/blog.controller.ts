import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { BlogPostService } from './blog.service';

@Controller('blog-posts')
export class BlogPostController {
  constructor(private readonly blogPostService: BlogPostService) {}

  @Get()
  getAll() {
    return this.blogPostService.getAllBlogPosts();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.blogPostService.getBlogPostById(Number(id));
  }
  @Post(':authorId')
  create(
    @Param('authorId') authorId: string,
    @Body() data: { title: string; content: string },
  ) {
    return this.blogPostService.createBlogPost(data.title, data.content, Number(authorId));
  }
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: { title?: string; content?: string },
  ) {
    return this.blogPostService.updateBlogPost(Number(id), data);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogPostService.deleteBlogPost(Number(id));
  }
}
