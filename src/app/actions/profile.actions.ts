'use server';

import { auth } from '@/lib/auth';
import { UpdateProfileSchema } from '@/lib/validation';
import { updateUserById } from '@/lib/users';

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

  try {
    await updateUserById(session.user.id, parsed.data);
    return { success: true };
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : 'Не удалось обновить профиль',
    };
  }
}
