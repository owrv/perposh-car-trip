import { Injectable } from '@nestjs/common';
import { RoutesClient } from '@googlemaps/routing';
import { GoogleConfig } from './google.config';

@Injectable()
export class GoogleRoutesService {
    private readonly routesClient: RoutesClient;

    constructor(
        private readonly googleConfig: GoogleConfig,
    ) {
        this.routesClient = new RoutesClient({
            apiKey: this.googleConfig.ApiKey,
        });
    }

    get client(): RoutesClient {
        return this.routesClient;
    }
}