import { getLoggedInUserId } from '@/features/user/lib/queries';
import { checkShopOwner } from './queries';

// Pages check this themselves as well as the layout, because Next.js can be
// asked for a page without its layout.
export const isLoggedInShopOwner = async (shopId: string) =>
  checkShopOwner(shopId, await getLoggedInUserId());
