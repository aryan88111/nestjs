import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class BlogPostService {
  constructor(private prisma: PrismaService) {}

  // Get all blog posts
  async getAllBlogPosts() {
    return this.prisma.blogPost.findMany({
      include: { author: true },
    });
  }

  // Get blog post by ID
  async getBlogPostById(id: number) {
    return this.prisma.blogPost.findUnique({
      where: { id },
      include: { author: true },
    });
  }

  // Create new blog post
  async createBlogPost(title: string, content: string, authorId: number) {
    return this.prisma.blogPost.create({
      data: { title, content, authorId },
    });
  }

  // Update blog post
  async updateBlogPost(id: number, data: { title?: string; content?: string }) {
    return this.prisma.blogPost.update({
      where: { id },
      data,
    });
  }

  // Delete blog post
  async deleteBlogPost(id: number) {
    return this.prisma.blogPost.delete({
      where: { id },
    });
  }
}
