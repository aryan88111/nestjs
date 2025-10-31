import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Get all users
 
  async getAllUsers() {
    return this.prisma.user.findMany();
  }

  // Get user by ID
  async getUserById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // Create new user
  async createUser(data: { name: string; email: string }) {
    return this.prisma.user.create({ data });
  }

  // Update user
  async updateUser(id: number, data: { name?: string; email?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // Delete user
  async deleteUser(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }}
