import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

/** Excepciones de dominio */
import {
  EmailAlreadyExistsException,
  CustomerNotFoundException,
} from '../../domain/exceptions/customer.exceptions';

/** Casos de uso */
import {
  CreateCustomerUseCase,
  GetCustomerUseCase,
  ListCustomersUseCase,
  UpdateCustomerUseCase,
  DeactivateCustomerUseCase,
} from '../../application/use-cases';

/** Dtos */
import { CreateCustomerDto, UpdateCustomerDto } from '../../application/dtos';

@ApiTags('customers')
@Controller('customers')
export class CustomerController {
  constructor(
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly getCustomerUseCase: GetCustomerUseCase,
    private readonly listCustomersUseCase: ListCustomersUseCase,
    private readonly updateCustomerUseCase: UpdateCustomerUseCase,
    private readonly deactivateCustomerUseCase: DeactivateCustomerUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new customer' })
  @ApiBody({ type: CreateCustomerDto })
  @ApiResponse({
    status: 201,
    description: 'The customer has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Email already exists.' })
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    try {
      return await this.createCustomerUseCase.execute(createCustomerDto);
    } catch (error: unknown) {
      if (error instanceof EmailAlreadyExistsException)
        throw new ConflictException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all customers' })
  @ApiResponse({ status: 200, description: 'Return all customers.' })
  async findAll() {
    return await this.listCustomersUseCase.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a customer by id' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'Return the customer.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async findOne(@Param('id') id: string) {
    try {
      return await this.getCustomerUseCase.execute(id);
    } catch (error: unknown) {
      if (error instanceof CustomerNotFoundException)
        throw new NotFoundException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a customer' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiBody({ type: UpdateCustomerDto })
  @ApiResponse({
    status: 200,
    description: 'The customer has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async update(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    try {
      return await this.updateCustomerUseCase.execute(id, {
        ...updateCustomerDto,
      });
    } catch (error: unknown) {
      if (error instanceof CustomerNotFoundException)
        throw new NotFoundException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deactivate a customer' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({
    status: 204,
    description: 'The customer has been successfully deactivated.',
  })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async remove(@Param('id') id: string) {
    try {
      await this.deactivateCustomerUseCase.execute(id);
    } catch (error: unknown) {
      if (error instanceof CustomerNotFoundException)
        throw new NotFoundException(error.message);

      const e = error as Error;
      throw new BadRequestException(e.message);
    }
  }
}
