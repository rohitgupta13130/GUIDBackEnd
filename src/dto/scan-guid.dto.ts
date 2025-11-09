import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class ScanGuidDto {
  @IsNotEmpty()
  @IsString()
  // if you want to enforce UUID v4 format, use IsUUID('4')
  @IsUUID('4', { message: 'guid must be a valid UUID v4' })
  guid: string;

  // optional metadata (e.g. device name, source)
   source?: string;
}
