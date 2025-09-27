import {
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreateUrlDto } from '../dto/create-url.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Url } from '../model/shorten.entity';
import { Repository } from 'typeorm';
import { nanoid } from 'nanoid';
import { UpdateUrlDto } from '../dto/update-url.dto';

@Injectable()
export class ShortenService {
  constructor(
    @InjectRepository(Url)
    private readonly urlRepository: Repository<Url>,
  ) {}
  async createUrl(createUrlDto: CreateUrlDto) {
    try {
      const code = nanoid(5);

      const url = this.urlRepository.create({
        ...createUrlDto,
        shortCode: code,
      });

      await this.urlRepository.save(url);

      const { accessCount, ...data } = url;

      return data;
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }

  async updateUrl(code: string, updateUrlDto: UpdateUrlDto) {
    try {
      const record = await this.shortUrlExist(code);

      record.url = updateUrlDto.url;

      await this.urlRepository.save(record);

      return record;
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }

  async getOriginalUrl(code: string) {
    try {
      const record = await this.shortUrlExist(code);

      record.accessCount++;

      await this.urlRepository.save(record);

      const { accessCount, ...data } = record;

      return data;
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }

  async deleteurl(code: string) {
    const record = await this.shortUrlExist(code);
    try {
      await this.urlRepository.delete(record.id);
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }

  async getUrlStatistics(code: string) {
    try {
      const record = await this.shortUrlExist(code);

      return record;
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }

  async shortUrlExist(code: string) {
    try {
      const url = await this.urlRepository.findOne({
        where: { shortCode: code },
      });

      if (!url) {
        throw new NotFoundException();
      }

      return url;
    } catch (err) {
      throw new RequestTimeoutException(err, {
        description: 'Database Error',
      });
    }
  }
}
