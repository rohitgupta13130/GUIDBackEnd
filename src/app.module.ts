import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GuidModule } from './guid/guid.module';

@Module({
  imports: [GuidModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
