import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ShortenModule } from './shorten/shorten.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './shorten/model/shorten.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      port: 5432,
      host: 'ep-aged-snow-adviprp0-pooler.c-2.us-east-1.aws.neon.tech',
      password: 'npg_HKWAQ1ZXGz5a',
      username: 'neondb_owner',
      database: 'neondb',
      entities: [Url],
      ssl: true,
      synchronize: true,
    }),
    ShortenModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
