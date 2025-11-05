import { Module } from '@nestjs/common';
import { CoresignalController } from './coresignal.controller';
import { CoresignalService } from './coresignal.service';
import { PrismaService } from 'prisma/prisma.service';

@Module({
  controllers: [CoresignalController],
  providers: [CoresignalService,PrismaService],
})
export class CoresignalModule {}
