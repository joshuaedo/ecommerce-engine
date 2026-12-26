import { Shop404 } from '@/features/shop/components/shop-404';
import { isLoggedInShopOwner } from '@/features/shop/lib/access';

export default async function ShopLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { shopId: string };
}>) {
  return (await isLoggedInShopOwner(params.shopId)) ? <>{children}</> : <Shop404 />;
}
