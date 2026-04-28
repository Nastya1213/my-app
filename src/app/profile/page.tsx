import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Header from '@/components/Header/Header';
import ProfileView from '@/components/Profile/ProfileView';
import { getUserById } from '@/lib/users';



export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const user = await getUserById(Number(session.user.id));

  

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <ProfileView user={user} />
      </div>
    </div>
  );
}
