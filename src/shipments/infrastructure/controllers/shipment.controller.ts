import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Inject,
  Patch,
  HttpCode,
  HttpStatus,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

/** Puertos */
import {
  ShipmentRepositoryPort,
  SHIPMENT_REPOSITORY,
} from '../../domain/ports/shipment-repository.port';

/** Excepciones de dominio */
import {
  ShipmentNotFoundException,
  InvalidShipmentException,
} from '../../domain/exceptions/shipment.exceptions';

/** Casos de uso */
import {
  CreateShipmentUseCase,
  UpdateShipmentStatusUseCase,
} from '../../application/use-cases';

/** Dtos */
import {
  CreateShipmentDto,
  UpdateShipmentStatusDto,
} from '../../application/dtos';

@ApiTags('shipments')
@Controller('shipments')
export class ShipmentController {
  constructor(
    private readonly createShipmentUseCase: CreateShipmentUseCase,
    private readonly updateShipmentStatusUseCase: UpdateShipmentStatusUseCase,
    @Inject(SHIPMENT_REPOSITORY)
    private readonly repository: ShipmentRepositoryPort,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new shipment' })
  @ApiBody({ type: CreateShipmentDto })
  @ApiResponse({
    status: 201,
    description: 'The shipment has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async create(@Body() createShipmentDto: CreateShipmentDto) {
    try {
      return await this.createShipmentUseCase.execute(createShipmentDto);
    } catch (error: unknown) {
      if (error instanceof InvalidShipmentException)
        throw new BadRequestException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a shipment by id' })
  @ApiParam({ name: 'id', description: 'Shipment ID' })
  @ApiResponse({ status: 200, description: 'Return the shipment.' })
  @ApiResponse({ status: 404, description: 'Shipment not found.' })
  async findOne(@Param('id') id: string) {
    const shipment = await this.repository.findById(id);
    if (!shipment)
      throw new NotFoundException(new ShipmentNotFoundException(id).message);

    return shipment;
  }

  @Get('customer/:id')
  @ApiOperation({ summary: 'Get all shipments for a customer' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({
    status: 200,
    description: 'Return all shipments for the specified customer.',
  })
  async findByCustomer(@Param('id') customerId: string) {
    return await this.repository.findByCustomerId(customerId);
  }

  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update shipment status' })
  @ApiParam({ name: 'id', description: 'Shipment ID' })
  @ApiBody({ type: UpdateShipmentStatusDto })
  @ApiResponse({
    status: 200,
    description: 'The shipment status has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Shipment not found.' })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateShipmentStatusDto: UpdateShipmentStatusDto,
  ) {
    try {
      await this.updateShipmentStatusUseCase.execute(
        id,
        updateShipmentStatusDto,
      );
    } catch (error: unknown) {
      if (error instanceof ShipmentNotFoundException)
        throw new NotFoundException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }
}
