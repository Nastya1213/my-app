import { AppDataSource, initDataSource } from '@/db/AppDataSource';
import { User } from '@/db/entity/User.entity';

export async function getUserById(id: number) {
  await initDataSource();

  const repo = AppDataSource.getRepository(User);

  const user = await repo.findOne({
    where: { id },
    relations: ['role'],
  });

  if (!user) {
    throw new Error('User not found');
  }

  return {
    id: user.id,
    first_name: user.first_name,
    last_name: user.last_name,
    name: user.name,
    email: user.email,
    phone: user.phone,
    birth_date: user.birth_date,
    image: user.image,
    is_active: user.is_active,
    created_at: user.created_at,
    emailVerified: user.emailVerified,
    role: user.role
      ? {
          id: user.role.id,
          name: user.role.name,
        }
      : null,
  };
}
