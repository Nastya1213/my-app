'use server';

import { auth } from '@/lib/auth';
import { AppDataSource, initDataSource } from '@/db/AppDataSource';
import { User } from '@/db/entity/User.entity';
import { UpdateProfileSchema } from '@/lib/validation';

export async function updateProfileAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Не авторизован' };
  }

  const raw = {
    first_name: formData.get('first_name') as string | undefined,
    last_name: formData.get('last_name') as string | undefined,
    phone: (formData.get('phone') as string) || null,
    birth_date: (formData.get('birth_date') as string) || null,
  };

  const parsed = UpdateProfileSchema.safeParse(raw);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? 'Ошибка валидации';
    return { error: firstError };
  }

  await initDataSource();
  const repo = AppDataSource.getRepository(User);
  const user = await repo.findOneBy({ id: Number(session.user.id) });

  if (!user) {
    return { error: 'Пользователь не найден' };
  }

  const data = parsed.data;

  if (data.first_name !== undefined) user.first_name = data.first_name;
  if (data.last_name !== undefined) user.last_name = data.last_name;
  if (data.phone !== undefined) user.phone = data.phone;
  if (data.birth_date !== undefined) user.birth_date = data.birth_date;

  user.name = `${user.first_name} ${user.last_name}`.trim();

  await repo.save(user);

  return { success: true };
}
