import { Dashboard } from '@/features/dashboard/components/dashboard';
import { isLoggedInShopOwner } from '@/features/shop/lib/access';
import { getShopOverview } from '@/features/dashboard/lib/queries';

interface DashboardPageProps {
  params: { shopId: string };
}

const DashboardPage = async ({ params }: DashboardPageProps) => {
  if (!(await isLoggedInShopOwner(params.shopId))) return null;

  const overview = await getShopOverview(params?.shopId);
  return <Dashboard overview={overview} />;
};

export default DashboardPage;
