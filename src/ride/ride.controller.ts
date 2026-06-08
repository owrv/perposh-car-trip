import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from '../app.service';
import { EstimateRouteInput } from '../models/estimateRouteInput.model';

@Controller('ride')
export class RideController {
  constructor(private readonly teste: AppService) {}

  @Get('list')
  findAll() {
    return 'listagem de rotas';
  }

  @Post('estimate')
  async createEstimate(@Body() obj: EstimateRouteInput): Promise<any> {
    console.log(obj);
    //const resRoute = this.teste.authenticateImplicitWithAdc();
    const resRoute = await this.teste.findGoogleMapsRoutes(obj);
    return resRoute;
  }
}
