import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { UserService } from './user.service';



@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAll() {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.userService.getUserById(Number(id));
  }

  @Post()
  create(@Body() data: { name: string; email: string }) {
    return this.userService.createUser(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: { name?: string; email?: string }) {
    return this.userService.updateUser(Number(id), data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.deleteUser(Number(id));
  }
}

