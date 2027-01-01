import { Shop404 } from '@/features/shop/components/shop-404';
import { isLoggedInShopOwner } from '@/features/shop/lib/access';

export default async function ShopLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: Promise<{ shopId: string }>;
  }>
) {
  const params = await props.params;

  const {
    children
  } = props;

  return (await isLoggedInShopOwner(params.shopId)) ? <>{children}</> : <Shop404 />;
}
