import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserModule } from './modules/user/user.module';
import { BlogModule } from './modules/blog/blog.module';


@Module({
  imports: [UserModule,BlogModule],
  providers: [PrismaService],
})
export class AppModule {}
