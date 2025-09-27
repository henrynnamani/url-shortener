import { Module } from '@nestjs/common';
import { ShortenController } from './shorten.controller';
import { ShortenService } from './providers/shorten.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './model/shorten.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Url])],
  controllers: [ShortenController],
  providers: [ShortenService]
})
export class ShortenModule {}
