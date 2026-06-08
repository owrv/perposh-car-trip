import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleConfig {
      private readonly apiUrl: string;
      private readonly apiKey: string;

      constructor(
            private readonly configService: ConfigService,
      ) { 
            this.apiUrl = this.configService.getOrThrow<string>('GOOGLE_API_ROUTES');
            this.apiKey = this.configService.getOrThrow<string>('GOOGLE_API_KEY');
      }

      get ApiUrl(): string {
            return this.apiUrl;
      }

      get ApiKey(): string {
            return this.apiKey;
      }
}
      