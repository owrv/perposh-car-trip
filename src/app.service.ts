import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { RoutesClient } from '@googlemaps/routing/build/src/v2';
import { Storage } from '@google-cloud/storage';

interface IAddrssForSearch {
  origin: string;
  destination: string;
}
@Injectable()
export class AppService {
  private readonly apiUrl: string =
    this.configService.get<string>('GOOGLE_API_ROUTES');
  private readonly apikey: string;
  private readonly routesClient: RoutesClient;

  constructor(
    private readonly httpService: HttpService,
    private configService: ConfigService,
  ) {}

  async findGoogleMapsRoutes(requestBody: any) {
    const headers = {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': this.apikey,
      'X-Goog-FieldMask':
        'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline',
    };
    try {
      const response = await firstValueFrom(
        this.httpService.post(this.apiUrl, requestBody, { headers }),
      );
      return response.data;
    } catch (error: Error | any) {
      console.error(`Erro ao chamar api do google routes: ${error.message}`);
      throw error;
    }
  }

  async testeGoogleApis(address: IAddrssForSearch) {
    try {
      this.routesClient.auth.apiKey = 'exemplo-de-chave';
      const [response] = await this.routesClient.computeRoutes({
        origin: {
          address: address.origin,
        },
        destination: {
          address: address.destination,
        },
        travelMode: 'DRIVE',
        routingPreference: 'TRAFFIC_AWARE',
        extraComputations: [3],
      });
      return response;
    } catch (error: Error | any) {
      console.error('Deu erro ao tentar chamar a a api', error.message);
    }
    return '';
  }

  async authenticateImplicitWithAdc() {
    const storage = new Storage({
      projectId: 'perposh-car-trip',
      apiKey: 'exemplo-de-chave',
    });
    const [buckets] = await storage.getBuckets();

    for (const bucket of buckets) {
      console.log(`- ${bucket.name}`);
    }

    console.log('Listed all storage buckets.');
    return storage;
  }

  getHello(): string {
    return 'Hello World!';
  }
}
