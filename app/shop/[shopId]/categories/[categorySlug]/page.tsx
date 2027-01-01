import CategorySettingsForm from '@/features/categories/components/category-settings-form';
import { getCategoryBySlug } from '@/features/categories/lib/queries';
import { getLoggedInUserId } from '@/features/user/lib/queries';

interface CategoryPageProps {
  params: Promise<{
    categorySlug: string;
    shopId: string;
  }>;
}

const CategoryPage = async (props: CategoryPageProps) => {
  const params = await props.params;

  const {
    categorySlug,
    shopId
  } = params;

  const userId = await getLoggedInUserId();
  const category = await getCategoryBySlug({ slug: categorySlug });

  const categoryObject = Array.isArray(category) ? category[0] : category;

  return (
    <div className='max-w-[750px] mx-auto py-3'>
      <CategorySettingsForm
        initialCategoryData={categoryObject}
        shopId={shopId}
        userId={userId}
      />
    </div>
  );
};

export default CategoryPage;
