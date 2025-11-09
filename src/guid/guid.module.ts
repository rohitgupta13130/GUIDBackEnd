import { Module } from '@nestjs/common';
import { GuidService } from './guid.service';
import { GuidController } from './guid.controller';

@Module({
  providers: [GuidService],
  controllers: [GuidController],
  exports: [GuidService],
})
export class GuidModule {}
