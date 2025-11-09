import { Body, Controller , Get, HttpCode, HttpStatus, Post} from '@nestjs/common';
import { GuidService } from './guid.service';
import { ScanGuidDto } from 'src/dto/scan-guid.dto';

@Controller('guid')
export class GuidController {
    constructor(private readonly guidService : GuidService){}

    @Get()
    getGuid(){
        const guid = this.guidService.getNewGuid();
        return {guid};
    }

    // POST /guid/scan -> accept scanned GUID from client
    @Post('scan')
    @HttpCode(HttpStatus.CREATED)
    postScannedGuid(@Body() body: ScanGuidDto) {
        // body is validated by ValidationPipe if enabled globally
        const { guid } = body;
        const created = this.guidService.saveScannedGuid(guid);
        return { ok: true, record: created };
    }

    
}
