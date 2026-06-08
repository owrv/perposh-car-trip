import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { IsDifferent } from '../validators/is-different.decorator';

export class EstimateRouteInput {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  readonly custumer_id: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  readonly origin!: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @IsDifferent('origin', { message: 'Destino deve ser diferente de origem' })
  readonly destination!: string;
}
