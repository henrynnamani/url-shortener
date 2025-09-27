import { PickType } from '@nestjs/mapped-types';
import { CreateUrlDto } from './create-url.dto';

export class UpdateUrlDto extends PickType(CreateUrlDto, ['url']) {}
