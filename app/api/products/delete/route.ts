import { checkProductOwner } from '@/features/shop/lib/queries';
import { deleteProduct } from '@/features/products/lib/mutations';
import { DeleteProductValidator } from '@/features/products/types/validators';
import { getLoggedInUserId } from '@/features/user/lib/queries';
import { z } from 'zod';

export async function PATCH(req: Request) {
  try {
    const body = await req.json();

    const productSlug = DeleteProductValidator.parse(body);

    const userId = await getLoggedInUserId();

    if (!userId) {
      return new Response('Unauthenticated', { status: 401 });
    }

    if (!(await checkProductOwner(productSlug.id, userId))) {
      return new Response('Unauthorized', { status: 403 });
    }

    const deletedProduct = await deleteProduct(productSlug);

    return new Response(JSON.stringify(deletedProduct), { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response(error.message, {
        status: 422,
      });
    }

    return new Response(error + ' Could not delete product', { status: 500 });
  }
}
