import { Injectable, NotFoundException } from '@nestjs/common';
import { ItemDto } from './item.dto';

@Injectable()
export class ItemsService {
  private readonly items = new Map<string, ItemDto>();

  constructor() {
    const now = new Date().toISOString();
    this.items.set('1', {
      id: '1',
      name: 'Welcome to Flui',
      description: 'Your first demo item — feel free to delete it.',
      createdAt: now,
    });
    this.items.set('2', {
      id: '2',
      name: 'Try the API',
      description: 'Visit /docs to explore the OpenAPI documentation.',
      createdAt: now,
    });
  }

  list(): ItemDto[] {
    return Array.from(this.items.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  get(id: string): ItemDto {
    const item = this.items.get(id);
    if (!item) throw new NotFoundException('Item not found');
    return item;
  }

  create(name: string, description: string): ItemDto {
    const id = String(Date.now());
    const item: ItemDto = {
      id,
      name,
      description,
      createdAt: new Date().toISOString(),
    };
    this.items.set(id, item);
    return item;
  }

  delete(id: string): { deleted: boolean } {
    if (!this.items.has(id)) throw new NotFoundException('Item not found');
    this.items.delete(id);
    return { deleted: true };
  }
}
