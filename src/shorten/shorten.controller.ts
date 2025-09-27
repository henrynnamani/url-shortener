import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ShortenService } from './providers/shorten.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';

@Controller('shorten')
export class ShortenController {
  constructor(private readonly shortenService: ShortenService) {}

  @Post('')
  createUrl(@Body() createUrlDto: CreateUrlDto) {
    return this.shortenService.createUrl(createUrlDto);
  }

  @Get(':url')
  getOriginalUrl(@Param('url') code: string) {
    return this.shortenService.getOriginalUrl(code);
  }

  @Put(':url')
  updateUrl(@Param('url') code: string, @Body() updateUrlDto: UpdateUrlDto) {
    return this.shortenService.updateUrl(code, updateUrlDto);
  }

  @Delete(':url')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUrl(@Param('url') code: string) {
    return this.shortenService.deleteurl(code);
  }

  @Get(':url/stats')
  getUrlStatistics(@Param('url') code: string) {
    return this.shortenService.getUrlStatistics(code);
  }
}
