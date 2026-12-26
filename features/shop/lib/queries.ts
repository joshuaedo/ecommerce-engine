import { db } from '@/lib/db';

const getShopById = async (id: string) => {
  try {
    const shop = await db.shop.findFirst({
      where: {
        id,
      },
    });

    return shop;
  } catch (error: any) {
    throw new Error(`Failed to get shop: ${error.message}`);
  }
};

const getShopsByCreatorId = async (creatorId: string) => {
  try {
    const shop = await db.shop.findMany({
      where: {
        creatorId,
      },
    });

    return shop;
  } catch (error: any) {
    throw new Error(`Failed to get shops: ${error.message}`);
  }
};

const checkShopOwner = async (
  shopId: string | undefined,
  creatorId: string | undefined
) => {
  // Prisma ignores undefined filters, so a missing id would match any shop
  if (!shopId || !creatorId) return false;

  try {
    const shop = await db.shop.findFirst({
      where: {
        id: shopId,
        creatorId,
      },
    });

    if (!shop) {
      return false;
    }

    return true;
  } catch (error: any) {
    throw new Error(`Failed to get shop: ${error.message}`);
  }
};

const checkProductOwner = async (id: string, userId: string) => {
  const product = await db.product.findUnique({ where: { id } });
  return checkShopOwner(product?.shopId, userId);
};

const checkCategoryOwner = async (id: string, userId: string) => {
  const category = await db.category.findUnique({ where: { id } });
  return checkShopOwner(category?.shopId, userId);
};

export {
  checkProductOwner,
  checkCategoryOwner,
  getShopById, getShopsByCreatorId, checkShopOwner };
