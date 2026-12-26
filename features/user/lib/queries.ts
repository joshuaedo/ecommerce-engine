import { getAuthSession } from '@/features/auth/lib/next-auth';
import { db } from '@/lib/db';

type getUserOptions = {
  username?: string | undefined;
  id?: string | undefined;
  email?: string | undefined | null;
};

const getUser = async ({ username, id, email }: getUserOptions) => {
  const where = id ? { id } : username ? { username } : email ? { email } : null;

  // An empty filter would match the first user in the database
  if (!where) return null;

  const user = await db.user.findFirst({
    where,
  });

  return user;
};

const getUserByUsername = async (username: string | undefined) => {
  return await getUser({ username });
};

const getUserById = async (id: string | undefined) => {
  return await getUser({ id });
};

const getUserByEmail = async (email: string | undefined | null) => {
  return await getUser({ email });
};

const getLoggedInUserId = async () => {
  const session = await getAuthSession();
  return session?.user?.id;
};
const getLoggedInUserFromDb = async () => {
  const session = await getAuthSession();
  return getUserById(session?.user?.id);
};

export {
  getUserByUsername,
  getUserById,
  getUserByEmail,
  getUser,
  getLoggedInUserId,
  getLoggedInUserFromDb,
};
