import { BadRequestException, Injectable } from '@nestjs/common';
import {v4 as uuidv4} from 'uuid';

export interface ScannedGuidRecord{
     id: string;
     guid: string;
     source?: string;
     receivedAt: string;
}

@Injectable()
export class GuidService {

    private scanned: ScannedGuidRecord[] = [];
    getNewGuid(): string {
        return uuidv4();
    }

    /**
   * Save a scanned guid. Returns the created record.
   * Throws BadRequestException if guid is missing/invalid (some extra check).
   */
  saveScannedGuid(guid: string, source?: string): ScannedGuidRecord {
    if (!guid) {
      throw new BadRequestException('guid is required');
    }
    // Optionally normalize or validate more here
    const record: ScannedGuidRecord = {
      id: uuidv4(),
      guid,
      source,
      receivedAt: new Date().toISOString(),
    };
    this.scanned.push(record);
    return record;
  }

  /**
   * Get all scanned records (latest first)
   */
  getAllScanned(): ScannedGuidRecord[] {
    return [...this.scanned].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  }

  
}
