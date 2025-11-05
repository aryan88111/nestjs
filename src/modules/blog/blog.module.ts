import { Module } from '@nestjs/common';
import { BlogPostService } from './blog.service';
import { BlogPostController } from './blog.controller';
import { PrismaService } from '../../../prisma/prisma.service';

@Module({
  controllers: [BlogPostController],
  providers: [BlogPostService, PrismaService],
})
export class BlogModule {}