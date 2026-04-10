import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiParam,
} from '@nestjs/swagger';
import { ItemsService } from './items.service';
import { ItemDto, CreateItemDto } from './item.dto';

@ApiTags('Items')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  @ApiOperation({ summary: 'List all items' })
  @ApiResponse({ status: 200, type: [ItemDto] })
  list(): { items: ItemDto[] } {
    return { items: this.itemsService.list() };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new item' })
  @ApiResponse({ status: 201, type: ItemDto })
  create(@Body() dto: CreateItemDto): ItemDto {
    return this.itemsService.create(dto.name, dto.description);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an item by ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, type: ItemDto })
  @ApiResponse({ status: 404, description: 'Item not found' })
  get(@Param('id') id: string): ItemDto {
    return this.itemsService.get(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an item by ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Item deleted' })
  @ApiResponse({ status: 404, description: 'Item not found' })
  delete(@Param('id') id: string): { deleted: boolean } {
    return this.itemsService.delete(id);
  }
}
