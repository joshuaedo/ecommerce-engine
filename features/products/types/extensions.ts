import { Product, Image, Category } from '@prisma/client';

export type ExtendedProduct = Product & {
  images: Image[];
  category: Category;
};

export type OrderedProduct = ExtendedProduct & {
  quantity: number;
};
