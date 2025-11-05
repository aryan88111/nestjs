import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class CoresignalService {
  private readonly BASE_URL = 'https://api.coresignal.com/cdapi/v2/company_multi_source/collect';
  private readonly API_KEY = process.env.CORESIGNAL_API_KEY;

  constructor(private prisma: PrismaService) {}

  async fetchAndStore(shorthand_name: string): Promise<any> {
    try {
      const url = `${this.BASE_URL}/${encodeURIComponent(shorthand_name)}`;
      console.log('Fetching Coresignal Data from this. urlll:', url);

      const response = await axios.get(url, {
        headers: {
          apikey: this.API_KEY,
        },
      });

      const apiData = response.data;
      console.log('response aagayayaaa', apiData);

      const saved = await this.prisma.coresignalData.create({
        data: {
          shorthand_name,
          data: apiData,
        },
      });
      console.log("db ma aayo data", saved);

      return {
        success: true,
        source: 'Coresignal',
        shorthand_name,
        storedId: saved.id,
        data: apiData,
      };
    } catch (error) {
      console.error('Coresignal Error:', error.response?.data || error.message);
      throw new HttpException(
        {
          message: 'Failed to fetch data from Coresignal',
          error: error.response?.data || error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findAll() {
    return this.prisma.coresignalData.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
