import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  findAll() {
    return [
      {
        id: 1,
        name: 'Macbook Pro',
        price: 70000,
      },
      {
        id: 2,
        name: 'Mechanical Keyboard',
        price: 3000,
      },
    ];
  }
}
