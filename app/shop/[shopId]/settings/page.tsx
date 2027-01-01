import ShopSettingsForm from '@/features/shop/components/shop-settings-form';
import { isLoggedInShopOwner } from '@/features/shop/lib/access';
import { getShopById } from '@/features/shop/lib/queries';

interface SettingsPageProps {
  params: Promise<{
    shopId: string;
  }>;
}

const SettingsPage = async (props: SettingsPageProps) => {
  const params = await props.params;
  if (!(await isLoggedInShopOwner(params.shopId))) return null;

  const shop = await getShopById(params.shopId);

  if (!shop) {
    return null;
  }

  return (
    <div className='max-w-[750px] mx-auto py-3 space-y-4'>
      <ShopSettingsForm initialShopData={shop} />
    </div>
  );
};

export default SettingsPage;
