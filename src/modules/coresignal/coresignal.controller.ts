import { Controller, Post, Get, Param } from '@nestjs/common';
import { CoresignalService } from './coresignal.service';

@Controller('coresignal')
export class CoresignalController {
  constructor(private readonly coresignalService: CoresignalService) {}

  @Get(':shorthand_name')
  async collect(@Param('shorthand_name') shorthand_name: string) {
    return this.coresignalService.fetchAndStore(shorthand_name);
  }

  @Get()
  async getAll() {
    return this.coresignalService.findAll();
  }
}
