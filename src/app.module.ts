import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserModule } from './modules/user/user.module';
import { BlogModule } from './modules/blog/blog.module';
import { CoresignalModule } from './modules/coresignal/coresignal.module';


@Module({
  imports: [UserModule,BlogModule,CoresignalModule],
  providers: [PrismaService],
})
export class AppModule {}
